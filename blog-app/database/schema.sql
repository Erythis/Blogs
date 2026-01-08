CREATE TABLE users (
 id SERIAL PRIMARY KEY,
 username TEXT UNIQUE NOT NULL,
 email TEXT UNIQUE NOT NULL,
 password TEXT NOT NULL,
 created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE posts (
 id SERIAL PRIMARY KEY,
 user_id INTEGER REFERENCES users(id),
 title TEXT,
 category TEXT,
 content TEXT,
 created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE characters (
 id SERIAL PRIMARY KEY,
 user_id INTEGER REFERENCES users(id),
 name TEXT,
 age TEXT,
 img TEXT,
 strength INTEGER,
 intelligence INTEGER,
 bravery INTEGER,
 description TEXT
);
