import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';

import { provideFirebaseApp, initializeApp } from '@angular/fire/app';
import { provideAuth, getAuth } from '@angular/fire/auth';

const firebaseConfig = {
  apiKey: 'AIzaSyADIqCGa8ThM_tq04dKkAX_0PY8EPeiCVg',
  authDomain: 'escalas-ibb.firebaseapp.com',
  projectId: 'escalas-ibb',
  storageBucket: 'escalas-ibb.firebasestorage.app',
  messagingSenderId: '436654248846',
  appId: '1:436654248846:web:95b48c76cdf70083b40adf',
};

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),

    // Firebase
    provideFirebaseApp(() => initializeApp(firebaseConfig)),
    provideAuth(() => getAuth()),
  ],
};
