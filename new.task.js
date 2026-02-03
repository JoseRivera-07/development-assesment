import {newTask} from "./auth.services.js";
import { getUserFromStorage } from "./storage.js";


export const renderAddTask = (container) => {

    const userData = getUserFromStorage()
    container.innerHTML = `
        <main>
            <section class="container">
                <h2>New Task</h2>
                <form id="newTask-form"> 

                    <div class="col-auto">
                        <label for="inputPassword6" class="col-form-label">Title</label>
                    </div>
                    <div class="col-auto">
                        <input id="title" type="text" class="form-control" aria-describedby="passwordHelpInline"> <br>
                    </div>

                    <div class="col-auto">
                        <label for="">Category</label>
                    </div>
                    <select id="category" class="form-select" aria-label="Default select example">
                        <option selected>Category</option>
                        <option value="1">Mathematics</option>
                        <option value="2">Physic</option>
                        <option value="3">History</option>
                        <option value="4">Computer Science</option>
                        <option value="5">Literature</option>
                    </select><br>

                    <div class="col-auto">
                        <label for="">Priority</label>
                    </div>
                    <select id="priority" class="form-select" aria-label="Default select example">
                        <option selected>Priority</option>
                        <option value="1">Low</option>
                        <option value="2">Medium</option>
                        <option value="3">High</option>
                    </select><br>

                    <div class="col-auto">
                        <label for="">Status</label>
                    </div>

                    <select  id="status" class="form-select" aria-label="Default select example">
                        <option selected>Status</option>
                        <option value="1">Pending</option>
                        <option value="2">In Progress</option>
                        <option value="3">Completed</option>
                    </select><br>

                    <button type="submit" class="btn btn-primary">Register task</button>
                    <p id="error"></p>
                </form>
            </section>
        </main>

    `

    const formAddTask = document.getElementById("newTask-form");

    formAddTask.addEventListener('submit', async (e) => {
        e.preventDefault();

        const title = document.getElementById('title').value.trim();
        let category = document.getElementById('category').value.trim();
        let status = document.getElementById('status').value.trim();
        let priority = document.getElementById('priority').value.trim();

        switch (category) {
            case "1":
                category =  "Mathematics"
            case "2":
                category = "Physic"
            case "3":
                category = "History"
            case "4":
                category = "Computer Science"
            case "5":
                category = "Literature"
        }

        switch (status) {
            case "1":
                status =  'Pending'
            case "2":
                status = 'In Progress'
            case "3":
                status = 'Complete'
        } 
        
        switch (priority) {
            case "1":
                priority =  'Low'
            case "2":
                priority = 'Medium'
            case "3":
                priority = 'High'
        }

        try {
            await newTask({
                owner:`${userData.email}`,
                title,
                category,
                priority,
                status
            });

            window.location.hash = '#/userView';
        } catch (error) {
            document.getElementById('error').textContent = error.message;
        }
    })
}