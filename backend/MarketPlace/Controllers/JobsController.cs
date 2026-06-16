using MarketPlace.Data.DTO;
using MarketPlace.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace MarketPlace.Controllers
{
    /// <summary>
    /// API for managing jobs
    /// </summary>
    [Route("api/[controller]")]
    [ApiController]
    public class JobsController : ControllerBase
    {
        private readonly MarketPlaceDbContext _context;

        public JobsController(MarketPlaceDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        [Route("GetJobs")]
        public async Task<IActionResult> GetJobs()
        {
            return Ok(await _context.Jobs.Include(j => j.Customer).ToListAsync());
        }

        [HttpGet("GetJobById/{id}")]
        public async Task<IActionResult> GetJobById(int id)
        {
            var job = await _context.Jobs
                .Include(j => j.Customer)
                .FirstOrDefaultAsync(j => j.Id == id);

            if (job == null)
                return NotFound();

            return Ok(job);
        }

        [HttpPost]
        [Route("CreateJob")]
        public async Task<IActionResult> CreateJob([FromBody] CreateJobDto jobDto)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var customer = _context.Customers.Where(x=> x.Id == jobDto.CustomerId).FirstOrDefault();
            if (customer == null)
                return NotFound(ModelState);

            var job = new Jobs
            {
                CustomerId = customer.Id,
                Description = jobDto.Description,
                Budget = jobDto.Budget,
                DueDate = jobDto.DueDate,
                StartDate = jobDto.StartDate
            };
            _context.Jobs.Add(job);
            await _context.SaveChangesAsync();

            return Ok(job);
        }


    }
}