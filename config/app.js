// ### Load the root .env file before reading database configuration.
require('dotenv').config();

let createError = require('http-errors');
let express = require('express');
let path = require('path');
let cookieParser = require('cookie-parser');
let logger = require('morgan');

let indexRouter = require('../routes/index');
let usersRouter = require('../routes/users');
let foodEntriesRouter = require('../routes/foodentries');
let authRouter = require('../routes/auth');


let app = express();

// ### Load Mongoose and the database configuration.
let mongoose = require('mongoose');
let DB = require('./db');
// ### Load session support and the configured Passport instance.
let session = require('express-session');
let MongoStore = require('connect-mongo').MongoStore;
let passport = require('./passport');

// ### Connect to MongoDB Atlas using the private environment value.
mongoose.connect(DB.URI)
  .then(function () {
    console.log('Connected to MongoDB Atlas');
  })
  .catch(function (error) {
    console.log('MongoDB connection failed: ' + error.message);
  });

// view engine setup
app.set('views', path.join(__dirname, '../views'));
app.set('view engine', 'ejs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
// ### Trust Render's proxy when running in production.
if (process.env.NODE_ENV === 'production') {
  app.set('trust proxy', 1);
}

// ### Store login sessions in MongoDB rather than server memory.
app.use(session({
  name: 'whatIAte.sid',
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({
    mongoUrl: DB.URI,
    collectionName: 'sessions'
  }),
  cookie: {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    maxAge: 2 * 60 * 60 * 1000
  }
}));

// ### Initialize Passport and restore users from their sessions.
app.use(passport.initialize());
app.use(passport.session());

// ### Make the signed-in user available to every EJS view.
app.use(function(req, res, next) {
  res.locals.currentUser = req.user || null;
  next();
});

app.use(express.static(path.join(__dirname, '../public')));
app.use('/bootstrap', express.static(
  path.join(__dirname, '../node_modules/bootstrap')
));

app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/foodentries', foodEntriesRouter);
// ### Make authentication routes available after session middleware.
app.use('/', authRouter);

// catch 404 and forward to error handler
app.use(function (req, res, next) {
  next(createError(404));
});

// error handler
app.use(function (err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error', { title: 'Error' });
});

module.exports = app;
