import {register} from './auth.services.js';

export const renderRegister = (container) => {
    container.innerHTML = `
        <main>
            <section class="container">
                <h2>Register</h2>

                <form id="register-form">
                    <div class="mb-3">
                        <label for="exampleInputEmail1" class="form-label">Email address</label>
                        <input id="email" type="email" class="form-control" id="exampleInputEmail1" aria-describedby="emailHelp">
                    </div>
                    <div class="mb-3">
                        <label for="exampleInputEmail1" class="form-label">Name</label>
                        <input id="name" type="TEXT" class="form-control"  aria-describedby="emailHelp">
                    </div>
                        <div class="col-auto">
                            <label for="inputPassword6" class="col-form-label">Password</label>
                        </div>
                        <div class="col-auto">
                            <input id="password" type="password" id="inputPassword6" class="form-control" aria-describedby="passwordHelpInline">
                        </div>
                        <div class="col-auto">
                            <span id="passwordHelpInline" class="form-text">
                            Must be 6-20 characters long.
                            </span>
                        </div>

                    <button type="submit" class="btn btn-primary">Register</button>
                        <p id="error"></p>
                        <p>
                            Already have an account?
                            <a href="#/login">Login</a>
                        </p>
                </form>
            </section>
        </main>

    `;

    const form = document.getElementById('register-form');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value.trim();
        const name = document.getElementById('name').value.trim();


        try {
            if (password.length < 6) {
                throw new Error('Password must be at least 6 characters');
            }

            await register({
                email,
                name,
                password,
                role: 'visitor'
            });

            window.location.hash = '#/login';

        } catch (error) {
            document.getElementById('error').textContent = error.message;
        }
    })


    
}

