import { AppController } from './controllers/AppController';
import { AppView } from './views/AppView';

// Initialisation de l'application
const appView = new AppView();
const appController = new AppController(appView);

appController.init();

