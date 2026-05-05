import os 
import time
def menu():
    print("+----------------------------------+")
    print("|           StudentHUB             |")
    print("+----------------------------------+")
    print("|  a) Add Study Session            |")
    print("|  b) View Study Summary           |")
    print("|  q) Quit                         |")
    print("+----------------------------------+")

def clear():
    # Clears terminal for Windows (cls) or Mac/Linux (clear)
    os.system('cls' if os.name == 'nt' else 'clear')
record = []
while True:
    clear()
    menu()
    inp = input().lower()  
    if inp == "a":                 
        try:
            clear()
            new = float(input("Enter hours to add: "))
            if new <= 0:
                print("Please enter a valid number.")
            else:
                record.append(new)
                print("Added successfully!")
                time.sleep(0.5)
        except ValueError:
            print("Please enter a valid number.")
            time.sleep(0.5)
    elif inp == "b":
        clear()
        display_hours = sum(record)
        display_rec = ", ".join(f"{r:g}" for r in record) if record else "None"
        print(f"Total Hours: {display_hours:g}")
        print(f"Record: {display_rec}")
        input("Press Enter to return to menu...")
    elif inp == "q":        
        print("Quitted Successfully")
        clear()
        break
    else:
        print("Invalid Input")

