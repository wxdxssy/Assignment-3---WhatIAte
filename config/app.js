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

let app = express();

// ### Load Mongoose and the database configuration.
let mongoose = require('mongoose');
let DB = require('./db');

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
app.use(express.static(path.join(__dirname, '../public')));
app.use('/bootstrap', express.static(
  path.join(__dirname, '../node_modules/bootstrap')
));

app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/foodentries', foodEntriesRouter);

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
