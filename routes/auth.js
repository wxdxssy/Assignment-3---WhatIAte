// ### Load Express and the configured Passport instance.
let express = require('express');
let router = express.Router();
let passport = require('../config/passport');

// ### Display the login page or redirect an already signed-in user.
router.get('/login', function(req, res, next) {
  if (req.isAuthenticated()) {
    return res.redirect('/foodentries');
  }

  res.render('authentication/login', {
    title: 'Login',
    loginError: req.query.error === '1'
  });
});

// ### Start Google login and request basic profile information.
router.get('/auth/google',
  passport.authenticate('google', { scope: ['profile'] })
);

// ### Complete Google login and establish the Passport session.
router.get('/auth/google/callback',
  passport.authenticate('google', {
    failureRedirect: '/login?error=1'
  }),
  function(req, res) {
    res.redirect('/foodentries');
  }
);

// ### Start GitHub login using public profile information.
router.get('/auth/github',
  passport.authenticate('github')
);

// ### Complete GitHub login and establish the Passport session.
router.get('/auth/github/callback',
  passport.authenticate('github', {
    failureRedirect: '/login?error=1'
  }),
  function(req, res) {
    res.redirect('/foodentries');
  }
);

// ### Log out and remove the server-side session.
router.post('/logout', function(req, res, next) {
  req.logout(function(error) {
    if (error) {
      return next(error);
    }

    req.session.destroy(function(error) {
      if (error) {
        return next(error);
      }

      res.clearCookie('whatIAte.sid');
      res.redirect('/');
    });
  });
});

// ### Export the authentication routes.
module.exports = router;