using MarketPlace.Data.DTO;
using MarketPlace.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

[ApiController]
[Route("api/customers")]
public class CustomersController : ControllerBase
{
    private readonly MarketPlaceDbContext _context;

    public CustomersController(MarketPlaceDbContext context)
    {
        _context = context;
    }
    [HttpPost]
    [Route("CreateCustomer")]
    public async Task<IActionResult> CreateCustomer([FromBody] CustomerDto customer)
    {
        var existingCustomer = await _context.Customers.FirstOrDefaultAsync(x =>
            x.FirstName.Equals(customer.FirstName, StringComparison.CurrentCultureIgnoreCase)
            && x.LastName.Equals(customer.LastName, StringComparison.CurrentCultureIgnoreCase));

        if (existingCustomer != null)
            return BadRequest(new { message = "Customer already exists." });

        var newCustomer = new Customers
        {
            FirstName = customer.FirstName,
            LastName = customer.LastName,
        };
        _context.Customers.Add(newCustomer);
        await _context.SaveChangesAsync();
        return Ok(new { message = "Customer created successfully." });
    }

    [HttpPut]
    [Route("UpdateCustomer/{id}")]
    public async Task<IActionResult> UpdateCustomer(int id, [FromBody] CustomerDto customer)
    {
        var existingCustomer = await _context.Customers.FindAsync(id);

        if (existingCustomer == null)
            return NotFound();

        existingCustomer.FirstName = customer.FirstName;
        existingCustomer.LastName = customer.LastName;
        await _context.SaveChangesAsync();
        return Ok(new { message = "Customer updated successfully." });
    }

    [HttpDelete]
    [Route("DeleteCustomer/{id}")]
    public async Task<IActionResult> DeleteCustomer(int id)
    {
        var customer = await _context.Customers.FindAsync(id);

        if (customer == null)
            return NotFound("Customer not found.");

        _context.Customers.Remove(customer);
        await _context.SaveChangesAsync();
        return Ok(new { Message = "Customer deleted successfully." });
    }

    [HttpGet]
    [Route("GetCustomers")]
    public async Task<IActionResult> GetCustomers()
    {
        return Ok(await _context.Customers.ToListAsync());
    }

    [HttpGet]
    [Route("GetCustomerById/{id}")]
    public async Task<IActionResult> GetCustomerById(int id)
    {
        var customer = await _context.Customers.FirstOrDefaultAsync(c => c.Id == id);

        if (customer == null)
            return NotFound();

        return Ok(customer);
    }

    [HttpGet("GetCustomerByLastName/{lastName}")]
    public async Task<IActionResult> GetCustomerByLastName(string lastName)
    {
        if (string.IsNullOrWhiteSpace(lastName))
            return BadRequest("Search term is required.");

        var customers = await _context.Customers.Where(c => c.LastName.Contains(lastName)).ToListAsync();

        if (!customers.Any())
            return NotFound();

        return Ok(customers);
    }

    [HttpGet("GetJobOffersByCustomer/{customerId}")]
    public async Task<IActionResult> GetJobOffersByCustomer(int customerId)
    {
        var result = await _context.JobOffers
            .Include(c => c.Contractor)
            .Include(j => j.Job)
            .Where(o => o.Job.CustomerId == customerId)
            .OrderBy(o => o.Job.Description)
            .ToListAsync();

        return Ok(result);
    }
}