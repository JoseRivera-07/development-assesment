import { login } from './auth.services.js'
import { saveUserToStorage } from './storage.js'

export const renderLogin = (container) => {
    container.innerHTML = `
        <main>
            <section class="container">
                <h2>Login</h2>

                <form id="login-form" class="card">
                    <div class="mb-3">
                        <label for="exampleInputEmail1" class="form-label">Email address</label>
                        <input id="email" type="email" class="form-control" id="exampleInputEmail1" aria-describedby="emailHelp">
                        <div id="emailHelp" class="form-text">We'll never share your email with anyone else.</div>
                    </div>

                    <div class="mb-3">
                        <label for="exampleInputPassword1" class="form-label">Password</label>
                        <input id="password" type="password" class="form-control" id="exampleInputPassword1">
                    </div>
                    <p>
                        Don't have an account?
                        <a href="#/register">Register Now</a>
                    </p>
                    <p style="color: red;" id="error"></p>
                    <button type="submit" class="btn btn-primary">Submit</button>
                </form>
            </section>
        </main>
    `

    const form = document.getElementById('login-form');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value.trim();

        try {
            const user = await login(email, password);
            if (!user || null) {
                throw new Error("Invalid credentials");
            }

            saveUserToStorage({ // Only non-sensitive session data is stored in localStorage.
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
            });

            if (user.role === "admin") {
                window.location.hash = '#/dashboard';
            } else {
                window.location.hash = '#/userView';

            }
        } catch (error) {
            document.getElementById('error').textContent = "Invalid credentials";
        }
    
    });
};

