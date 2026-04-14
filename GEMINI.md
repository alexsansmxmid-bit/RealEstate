# CalculadoraUTM

A simple C# console application targeting .NET 10.0. This project serves as a starting point for building a calculator application or performing UTM (Universal Transverse Mercator) related calculations.

## Project Overview

- **Main Technologies:** C#, .NET 10.0
- **Architecture:** Console Application
- **Purpose:** To implement a calculator or UTM-related logic in a command-line environment.

## Building and Running

You can use the standard .NET CLI commands to build and run this project:

- **Build the project:**
  ```powershell
  dotnet build
  ```

- **Run the project:**
  ```powershell
  dotnet run --project CalculadoraUTM
  ```

- **Restore dependencies:**
  ```powershell
  dotnet restore
  ```

## Development Conventions

- **Implicit Usings:** Enabled in the `.csproj` file to keep the source files clean.
- **Nullable Reference Types:** Enabled to improve type safety and reduce null-related bugs.
- **Coding Style:** Follows the modern C# console template conventions (top-level statements).
- **Architecture:** Keep logic modular; consider creating separate classes for complex calculations as the project grows.

## Future Plans (TODO)

- [ ] Implement core calculator functionality.
- [ ] Add UTM coordinate transformation logic if applicable.
- [ ] Add unit tests for calculation logic.
