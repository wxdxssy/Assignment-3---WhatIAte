INFR3120 — Web and Script Programming - Assignment 3  
Waseed Obaid
What I Ate Today

--Overview--

What I Ate Today is a food-recording application built with Node.js,
Express, MongoDB Atlas, Mongoose, and EJS.

Users manually enter foods and their nutrition values. The application
supports creating, viewing, editing, and deleting entries.

This demonstration uses a shared public collection. It does not include
private user accounts, automatic nutrition lookup, or daily-total calculations.

--Course materials--

The INFR3120 lecture demonstrations and supplied slides provided the
Express Generator workflow, configuration structure, Express routes,
EJS partials and conditions, MongoDB connection, schemas, and CRUD concepts.

--Express Generator--

Author/source: Express.js contributors.

https://github.com/expressjs/generator

The initial application was generated with:

```bash
express --view=ejs what-i-ate-today
```

The generated server file was moved from `bin/www` to `server.js`.
The application configuration was moved into `config/app.js`,
with its file paths updated accordingly.

-- Bootstrap --

Author/source: Bootstrap

- https://getbootstrap.com/docs/5.3/components/navbar/
- https://getbootstrap.com/docs/5.3/content/tables/
- https://getbootstrap.com/docs/5.3/forms/overview/
- https://getbootstrap.com/docs/5.3/utilities/spacing/

Bootstrap supplies the adapted responsive navbar, form styling,
buttons, table styling, and spacing utilities.

--Custom CSS--

The custom CSS is in `public/content/app.css`. It adapts the
cream-and-sage palette used in my earlier portfolio to this application's
navigation, footer, sections, and forms.

--Mongoose--

Author/source: Mongoose

- https://mongoosejs.com/docs/guide.html
- https://mongoosejs.com/docs/validation.html
- https://mongoosejs.com/docs/documents.html

Additional documentation was used for the `required`, `min`, and `enum`
validators and saving an existing document after retrieving it by ID.

--dotenv--

Author/source: motdotla/dotenv.

https://github.com/motdotla/dotenv

Used to load the local `.env` file into `process.env`.
This package setup supplements the lecture configuration to implement
the assignment's environment-variable requirement.

--JavaScript references--

Author/source: MDN Web Docs

- https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim
- https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/toISOString
- https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/slice

These references explain whitespace cleanup and date formatting.

--Wireframe Visual--

AI was used assist in the creation of the visual wireframe

--Repository--

Public repository:
https://github.com/wxdxssy/Assignment-3---WhatIAte

Live website: https://assignment-3-whatiate.onrender.com/


The server uses the hosting provider's PORT environment variable
when supplied and otherwise defaults to port 3000.