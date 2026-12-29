import calendar

print("Welcome to calendar app")

year = int(input("Enter the year: "))
month = int(input("Enter the month: "))

print(calendar.month(year, month))

print("Thank you for using calendar app")