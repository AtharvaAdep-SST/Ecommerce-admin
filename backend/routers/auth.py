
from datetime import UTC, datetime, timedelta

import jwt
from fastapi import APIRouter, HTTPException
from pwdlib import PasswordHash
from pydantic import BaseModel, EmailStr

router = APIRouter(prefix="/api/auth", tags=["Authentication"])

password_hash = PasswordHash.recommended()

SECRET_KEY = "change-this-to-a-long-random-secret-before-deployment"
ALGORITHM = "HS256"

# Temporary storage (will later be replaced by database)
customers = {}
admins = {}


class RegisterRequest(BaseModel):
    name: str
    email: EmailStr
    phone: str
    password: str


class LoginRequest(BaseModel):
    email: EmailStr
    password: str


def create_token(email: str, role: str):
    payload = {
        "sub": email,
        "role": role,
        "exp": datetime.now(UTC) + timedelta(hours=2)
    }

    return jwt.encode(payload, SECRET_KEY, algorithm=ALGORITHM)


@router.post("/register")
def register_customer(data: RegisterRequest):

    if data.email in customers:
        raise HTTPException(status_code=400, detail="Email already registered")

    customers[data.email] = {
        "name": data.name,
        "email": data.email,
        "phone": data.phone,
        "password": password_hash.hash(data.password),
        "role": "customer"
    }

    return {
        "message": "Customer registered successfully"
    }


@router.post("/admin/register")
def register_admin(data: RegisterRequest):

    if data.email in admins:
        raise HTTPException(status_code=400, detail="Admin email already registered")

    admins[data.email] = {
        "name": data.name,
        "email": data.email,
        "phone": data.phone,
        "password": password_hash.hash(data.password),
        "role": "admin"
    }

    return {
        "message": "Admin registered successfully"
    }


@router.post("/login")
def login_customer(data: LoginRequest):

    user = customers.get(data.email)

    if not user or not password_hash.verify(data.password, user["password"]):
        raise HTTPException(status_code=401, detail="Invalid email or password")

    return {
        "message": "Customer login successful",
        "token": create_token(data.email, "customer"),
        "user": {
            "name": user["name"],
            "email": user["email"],
            "role": "customer"
        }
    }


@router.post("/admin/login")
def login_admin(data: LoginRequest):

    admin = admins.get(data.email)

    if not admin or not password_hash.verify(data.password, admin["password"]):
        raise HTTPException(status_code=401, detail="Invalid email or password")

    return {
        "message": "Admin login successful",
        "token": create_token(data.email, "admin"),
        "user": {
            "name": admin["name"],
            "email": admin["email"],
            "role": "admin"
        }
    }
