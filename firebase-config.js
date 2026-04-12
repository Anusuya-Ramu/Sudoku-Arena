const firebaseConfig = {
  apiKey: "AIzaSyAzxAH6YrUCb4MtP40Yu4n9c9mabmiuVyw",
  authDomain: "sudoku-arena-164e2.firebaseapp.com",
  projectId: "sudoku-arena-164e2",
  storageBucket: "sudoku-arena-164e2.firebasestorage.app",
  messagingSenderId: "1014808037495",
  appId: "1:1014808037495:web:3c9a5ee7284efe26891e72"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();