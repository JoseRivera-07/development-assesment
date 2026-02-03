import { clearStorage, getUserFromStorage, saveUserToStorage } from './storage.js';
export const renderUserView = (container) => {
    const user = getUserFromStorage();
    
    container.innerHTML = `
        
        <!DOCTYPE html>
        <html lang="en">

        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>CRUDTASK - My Tasks</title>
            <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet">
            <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
            <link rel="stylesheet" href="style.css">
        </head>

        <body>
            <div class="container-fluid">
                <div class="row">
                    <nav class="col-12 col-md-1 col-lg-2 text-white min-vh-100 p-3 sidebar">
                        <div class="logo">
                            <img src="Imagenes/Logo.png" alt="TaskFlow Logo" class="logo-img">

                            <h1 class="title">CRUDZASO</h1>
                        </div>



                        <ul class="nav flex-column">
                            <li class="nav-item">
                                <a href="#" class="nav-link text-white active">
                                    My Tasks
                                </a>
                            </li>
                            <li class="nav-item">
                                <a href="#/profile" class="nav-link text-white">
                                    profile
                                </a>
                            </li>
                            <li class="nav-item">
                                <a href="#" class="nav-link text-white">
                                    Tasks
                                </a>
                            </li>
                        </ul>
                    </nav>
                    <main class="col-12 col-md-9 col-lg-10 p-4">
                        <!-- Header del Dashboard -->
                        <header class="d-flex justify-content-between align-items-center mb-4">
                            <div>
                                <h1 class="h3 mb-1"> <strong style="color: black;font-weight: 900; font-size: 15px;"
                                        id="userName">My Tasks</strong></h1>
                                <time id="currentTime" class="text-muted"></time>
                            </div>

                            <div class="d-flex align-items-center gap-3">
                                <button class="btn btn-outline-secondary">

                                </button>
                                <button id="logoutBtn" class="btn btn-outline-danger">
                                    <i class="fas fa-sign-out-alt"></i>
                                </button>
                            </div>
                        </header>

                        <section class="d-flex justify-content-between align-items-center mb-4 ">
                            <div class="cont-desc">
                                <h1 class="h3 mb-1"><strong>Task Management</strong></h1>
                                <p class="text-muted">View, edit and organize all academic tasks in one place</p>
                                <br>
                            </div>

                            <button id="add-task" class="btn btn-primary">+ New Task</button>


                        </section>

                        <!-- Sección de tarjetas del dashboard -->
                        <div class="container-fluid">
                            <div class="row g-4">
                                <div class="col-12 col-sm-6 col-lg-3">
                                    <div class="card text-center h-100">
                                        <div class="card-body">
                                            <img src="Imagenes/PruebaDeFotoDeperfil.jpeg" alt="Tasks" class="mb-3" width="60">
                                            <h5 class="card-title" id="count">All Tasks</h5>
                                            <p class="card-text text-muted">Total Tasks</p>
                                        </div>
                                    </div>
                                </div>

                                <div class="col-12 col-sm-6 col-lg-3">
                                    <div class="card text-center h-100">
                                        <div class="card-body">
                                            <img src="Imagenes/PruebaDeFotoDeperfil.jpeg" alt="Projects" class="mb-3"
                                                width="60">
                                            <h5 class="card-title" id="in-progres">In Progress </h5>
                                            <p class="card-text text-muted">In Progress</p>
                                        </div>
                                    </div>
                                </div>

                                <div class="col-12 col-sm-6 col-lg-3">
                                    <div class="card text-center h-100">
                                        <div class="card-body">
                                            <img src="Imagenes/PruebaDeFotoDeperfil.jpeg" alt="Calendar" class="mb-3"
                                                width="60">
                                            <h5 class="card-title" id="complete">Completed</h5>
                                            <p class="card-text text-muted">Completed</p>
                                        </div>
                                    </div>
                                </div>

                                <div class="col-12 col-sm-6 col-lg-3">
                                    <div class="card text-center h-100">
                                        <div class="card-body">
                                            <img src="Imagenes/PruebaDeFotoDeperfil.jpeg" alt="Settings" class="mb-3"
                                                width="60">
                                            <h5 class="card-title" id="pending-r">pending-r</h5>
                                            <p class="card-text text-muted">Pending Review</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </main>
                </div>
            </div>

            <script src="index.js"></script>
        </body>

        </html>
  `;

    const addTask = document.getElementById('add-task');

    addTask.addEventListener('click', () => {
        window.location.hash = '#/addTask'
    })

    const logOut = document.getElementById('logoutBtn');
    logOut.addEventListener('click', () => {
        clearStorage();
        window.location.hash = '#/login'
    })
};
