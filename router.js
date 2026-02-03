import {renderLogin} from './login.view.js';
import {renderRegister} from './register.view.js';
import {renderProfile} from './profile.view.js';
import {getUserFromStorage} from './storage.js';
import {renderUserView} from './user.view.js';
import {renderAddTask} from './new.task.js'

const routes = {
    '#/login': renderLogin,
    '#/register': renderRegister,
    '#/profile': renderProfile,
    '#/userView': renderUserView,
    '#/addTask': renderAddTask
};

export const router = () => {
    const app = document.getElementById('app');
    const hash = window.location.hash || '#/login';
    const user = getUserFromStorage();

    // Protected route: Routes are protected before rendering to avoid exposing private information.

    if (hash === '#/userView' && !user) {
        window.location.hash = '#/login';
        return;
    }
    if (hash === '#/profile' && !user) {
        window.location.hash = '#/login';
        return;
    }
    if (hash === '#/addTask' && !user) {
        window.location.hash = '#/login';
        return;
    }
    const render = routes[hash];
    app.innerHTML = '';
    render(app)
}