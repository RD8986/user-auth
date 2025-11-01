from fastapi import APIRouter
from ..models import SignupModel, LoginModel
from .controller import signup_user, login_user

router = APIRouter(prefix="/auth", tags=["Auth"])

@router.post("/signup")
def signup(data: SignupModel):
    return signup_user(data)

@router.post("/login")
def login(data: LoginModel):
    return login_user(data)
