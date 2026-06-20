class Media {
  constructor(title) {
    this._title = title;
    this._isCheckedOut = false;
    this._rating = [];
  }
  get title() {
    return this._title;
  }
  get isCheckedOut() {
    return this._isCheckedOut;
  }
  get rating() {
    return this._rating;
  }
  getAverageRating() {
    return this._rating.reduce((acc, ra) => acc + ra, 0) / this._rating.length;
  }
  toggleCheckOutStatus() {
    this._isCheckedOut = !this._isCheckedOut;
  }
  addRating(rate) {
    if (rate instanceof "number") {
      this._rating.push(rate);
    } else {
      console.error("Invalid input provided");
    }
  }
}

class Book extends Media {
  constructor(auth, title, page) {
    super(title);
    this._author = auth;
    this._pages = page;
    this._isCheckedOut = false;
    this._rating = [];
  }
  get author() {
    return this._author;
  }
  get title() {
    return this._title;
  }
  get pages() {
    return this._pages;
  }
  get isCheckedOut() {
    return this._isCheckedOut;
  }
  get rating() {
    return this._rating;
  }
}

class Movie extends Media {
  constructor(dir, title, run) {
    super(title);
    this._director = dir;
    this._runTime = run;
    this._isCheckedOut = false;
    this._rating = [];
  }
  get director() {
    return this._director;
  }
  get title() {
    return this._title;
  }
  get isCheckedOut() {
    return this._isCheckedOut;
  }
  get rating() {
    return this._rating;
  }
}

class CD extends Media {
  constructor(art, title) {
    super(title);
    this._artist = art;
    this._isCheckedOut = false;
    this._rating = [];
    this._songs = [];
  }
  get artist() {
    this._artist;
  }
  get title() {
    return this._title;
  }
  get isCheckedOut() {
    return this._isCheckedOut;
  }
  get rating() {
    return this._rating;
  }
  get songs() {
    return this._songs;
  }
}
