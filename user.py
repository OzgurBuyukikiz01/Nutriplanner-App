class User:
    def __init__(self, username="", password="", email=""):
        self.username = username
        self.password = password
        self.email = email

    def register(self):
        self.username = input("Enter username: ").strip()
        self.password = input("Enter password: ").strip()
        pass_check = input("Re-enter password: ").strip()
        self.email = input("Enter email: ").strip()

        if self.password != pass_check:
            print("Passwords don't match. Registration failed.")
            return False

        try:
            with open("register.txt", "a") as file:
                # Basit bir CSV formatında kaydediyoruz
                file.write(f"{self.username},{self.password},{self.email}\n")
            print("Registration successful!")
            return True
        except Exception as e:
            print(f"An error occurred during registration: {e}")
            return False

    def login(self):
        self.username = input("Enter username: ").strip()
        self.password = input("Enter password: ").strip()

        try:
            with open("register.txt", "r") as file:
                for line in file:
                    # Boş satırları atla
                    if not line.strip():
                        continue
                    # Satırları güvenli bir şekilde ayır
                    try:
                        stored_username, stored_password, stored_email = line.strip().split(",")
                    except ValueError:
                        print(f"Malformed line ignored: {line.strip()}")
                        continue

                    # Kullanıcı bilgilerini doğrula
                    if stored_username == self.username and stored_password == self.password:
                        print("Login successful!")
                        return True
                print("Login failed!")
                return False
        except FileNotFoundError:
            print("No registered users found. Please register first.")
            return False
        except Exception as e:
            print(f"An error occurred during login: {e}")
            return False
