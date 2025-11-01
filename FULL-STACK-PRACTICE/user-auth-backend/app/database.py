import pyodbc

SERVER = "localhost\\SQLEXPRESS"  # Use SQLEXPRESS for most local setups
DATABASE = "UserAuthDB"
USERNAME = "User"
PASSWORD = "User@123"
DRIVER = "ODBC Driver 18 for SQL Server"

def get_connection():
    try:
        conn = pyodbc.connect(
            f"DRIVER={{{DRIVER}}};"
            f"SERVER={SERVER};"
            f"DATABASE={DATABASE};"
            f"UID={USERNAME};"
            f"PWD={PASSWORD};"
            "Encrypt=no;"
            "TrustServerCertificate=yes;",
            timeout=10
        )
        conn.autocommit = True  # Auto-commit after each operation
        return conn

    except Exception as e:
        raise e
