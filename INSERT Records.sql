SELECT STRING_AGG(
'INSERT INTO Jobs (StartDate, DueDate, Budget, Description, AcceptedBy, Status, CustomerId) VALUES (' +
'''' + CONVERT(VARCHAR, StartDate, 23) + ''', ' +
'''' + CONVERT(VARCHAR, DueDate, 23) + ''', ' +
CAST(Budget AS VARCHAR) + ', ' +
'''' + REPLACE(ISNULL(Description,''), '''', '''''') + ''', ' +
CAST(ISNULL(AcceptedBy,0) AS VARCHAR) + ', ' +
CAST(Status AS VARCHAR) + ', ' +
CAST(CustomerId AS VARCHAR) +
');'
, CHAR(13) + CHAR(10))
FROM Jobs;

SELECT STRING_AGG(
'INSERT INTO JobOffers (JobId, ContractorId, OfferPrice, CreatedAt, Status) VALUES (' +
CAST(JobId AS VARCHAR) + ', ' +
CAST(ContractorId AS VARCHAR) + ', ' +
CAST(OfferPrice AS VARCHAR) + ', ' +
'''' + CONVERT(VARCHAR, CreatedAt, 120) + ''', ' +
CAST(Status AS VARCHAR) +
');'
, CHAR(13) + CHAR(10))
FROM JobOffers;

SELECT STRING_AGG(
'INSERT INTO Customers (FirstName, LastName) VALUES (' +
'''' + REPLACE(ISNULL(FirstName,''), '''', '''''') + ''', ' +
'''' + REPLACE(ISNULL(LastName,''), '''', '''''') + '''' +
');'
, CHAR(13) + CHAR(10))
FROM Customers;

SELECT STRING_AGG(
'INSERT INTO Contractors (BusinessName, Rating) VALUES (' +
'''' + REPLACE(ISNULL(BusinessName,''), '''', '''''') + ''', ' +
COALESCE(CAST(Rating AS VARCHAR), 'NULL') +
');'
, CHAR(13) + CHAR(10))
FROM Contractors;