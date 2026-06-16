using MarketPlace.Models;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace MarketPlace.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ContractorsController : ControllerBase
    {
        private readonly MarketPlaceDbContext _context;

        public ContractorsController(MarketPlaceDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        [Route("GetContractors")]
        public async Task<IActionResult> GetContractors()
        {
            return Ok(await _context.Contractors.ToListAsync());
        }
    }
}
