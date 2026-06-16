using MarketPlace.Data.DTO;
using MarketPlace.Data.Enums;
using MarketPlace.Models;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace MarketPlace.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class JobOffersController : ControllerBase
    {
        private readonly MarketPlaceDbContext _context;

        public JobOffersController(MarketPlaceDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        [Route("GetJobOffers")]
        public async Task<IActionResult> GetJobOffers()
        {
            var result = await _context.JobOffers
                .Include(o => o.Contractor)
                .Include(o => o.Job)
                .OrderBy(o => o.Job.Description)
                .ToListAsync();

            return Ok(result);
        }


        [HttpPost]
        [Route("CreateJobOffer")]
        public async Task<IActionResult> CreateJobOffer([FromBody] JobOfferDto jobOfferDto)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            // Validate Contractor exists
            var contractorExists = await _context.Contractors
                .AnyAsync(c => c.Id == jobOfferDto.ContractorId);

            if (!contractorExists)
            {
                return BadRequest("Invalid ContractorId.");
            }

            // Prevent duplicate offer by same contractor for same job
            var existingOffer = await _context.JobOffers
                .FirstOrDefaultAsync(o =>
                    o.JobId == jobOfferDto.JobId &&
                    o.ContractorId == jobOfferDto.ContractorId);

            if (existingOffer is not null) // update offer
            {
                existingOffer.OfferPrice = jobOfferDto.OfferPrice;
                await _context.SaveChangesAsync();
                return Ok(new
                {
                    message = "Job offer updated successfully",
                    data = existingOffer
                });
            }

            var jobOffer = new JobOffers
            {
                JobId = jobOfferDto.JobId,
                ContractorId = jobOfferDto.ContractorId,
                OfferPrice = jobOfferDto.OfferPrice,
                CreatedAt = DateTime.Now,
                Status = JobOfferStatus.Pending
            };

            _context.JobOffers.Add(jobOffer);
            await _context.SaveChangesAsync();

            return Ok(new
            {
                message = "Job offer created successfully",
                data = jobOffer
            });
        }

        [HttpPost]
        [Route("AcceptJobOffer")]
        public async Task<IActionResult> AcceptJobOffer([FromBody] int jobOfferId)
        {
            if (jobOfferId == 0)
                return BadRequest("Invalid jobOfferId");

            var selectedOffer = await _context.JobOffers
                .FirstOrDefaultAsync(x => x.Id == jobOfferId);

            if (selectedOffer == null)
                return NotFound("Job offer not found");

            var jobOffers = await _context.JobOffers
                .Where(x => x.JobId == selectedOffer.JobId)
                .ToListAsync();

            var job = await _context.Jobs
                .FirstOrDefaultAsync(x => x.Id == selectedOffer.JobId);

            if (job == null)
                return NotFound("Job not found");

            foreach (var offer in jobOffers)
            {
                offer.Status = offer.Id == jobOfferId
                    ? JobOfferStatus.Accepted
                    : JobOfferStatus.Rejected;
            }

            job.Status = JobStatus.Completed;

            await _context.SaveChangesAsync();

            return Ok(new
            {
                message = "Job offer accepted successfully"
            });
        }

    }
}
