import { SignInButton } from "@clerk/nextjs";

export default function loginPage() {
    return (
        <div>
        <h1>Login</h1>
             <SignInButton>
                <button>SingIn</button>
             </SignInButton>
        </div>
    )
}