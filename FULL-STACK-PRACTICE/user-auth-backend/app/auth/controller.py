from fastapi import HTTPException, status
from ..models import SignupModel, LoginModel
from ..utils.hashing import hash_password, verify_password
from ..database import get_connection
import pyodbc

# SIGNUP FUNCTION
def signup_user(data: SignupModel):
    conn = get_connection()
    cursor = conn.cursor()

    try:
        # Check if email already exists
        cursor.execute("SELECT email FROM Users WHERE email = ?", data.email)
        if cursor.fetchone():
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Email already registered."
            )

        # Hash password
        hashed_pw = hash_password(data.password)

        # Insert user
        cursor.execute("""
            INSERT INTO Users (
                first_name, last_name, email, password_hash,
                phone, gender, date_of_birth, address,
                city, state, country, postal_code
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, (
            data.first_name,
            data.last_name,
            data.email,
            hashed_pw,
            data.phone,
            data.gender,
            str(data.date_of_birth),
            data.address,
            data.city,
            data.state,
            data.country,
            data.postal_code
        ))

        conn.commit()
        return {"message": "✅ User registered successfully"}

    except HTTPException:
        conn.rollback()
        raise
    except pyodbc.Error as e:
        conn.rollback()
        print("SQL Error:", e)
        raise HTTPException(status_code=500, detail="Database operation failed.")
    except Exception as e:
        conn.rollback()
        print("Unexpected error:", e)
        raise HTTPException(status_code=500, detail=str(e))
    finally:
        cursor.close()
        conn.close()


# LOGIN FUNCTION
def login_user(data: LoginModel):
    conn = get_connection()
    cursor = conn.cursor()

    try:
        cursor.execute("SELECT password_hash FROM Users WHERE email = ?", data.email)
        result = cursor.fetchone()

        if not result:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid email or password."
            )

        stored_hash = result[0]

        if not verify_password(data.password, stored_hash):
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid email or password."
            )

        return {"message": "Login successful"}

    except HTTPException:
        raise
    except Exception as e:
        print("Login error:", e)
        raise HTTPException(status_code=500, detail="Server error.")
    finally:
        cursor.close()
        conn.close()
