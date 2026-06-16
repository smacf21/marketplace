# MarketPlace App

---

## 🙏 Gratitude

First, I would like to sincerely thank you for giving me the opportunity to be considered for this role.  
This project has been a valuable learning experience, and I truly appreciate the chance to demonstrate my skills through this technical assessment.

---

## 📌 Project Overview

This is a full-stack MarketPlace system built using:

- ASP.NET Core Web API (.NET)
- Entity Framework Core
- SQL Server
- React (TypeScript)

It allows:
- Customers to create and manage jobs
- Contractors to submit offers
- Customers to accept job offers
- Job status tracking throughout the workflow

---

# ⚙️ BACKEND SETUP (ASP.NET Core API)

---

## 1. Requirements

Make sure the following are installed:

- Visual Studio 2022 or later
- .NET 6 SDK or later
- SQL Server (LocalDB or full SQL Server)
- Entity Framework CLI tools

If EF tools are not installed:

```bash
dotnet tool install --global dotnet-ef


## 2. Open API Project
MarketPlace.sln in Visual Studio.

## 3. Configure Database
appsettings.json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=localhost;Database=MarketPlaceDB;Trusted_Connection=True;TrustServerCertificate=True;"
  }
}
## 4. Run Database Migration

Open Package Manager Console or terminal:
dotnet ef database update

## 4. Run insert script
Open file INSERT Records.sql

## 6. Run API
the api will either run in these ports.
https://localhost:7112;
http://localhost:5027

---

# ⚙️ FRONTEND SETUP (REACT TypeScript)

---

## 1. Open job-marketplace

## 2. Install dependencies
npm install

## 3. Configure API URL
src/services/apiService.ts

export const api = axios.create({
  baseURL: "https://localhost:7112/api",
});

## 4. Run React App
npm run dev