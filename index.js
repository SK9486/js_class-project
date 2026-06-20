class Media {
  constructor(title) {
    this._title = title;
    this._isCheckedOut = false;
    this._ratings = [];
  }
  get title() {
    return this._title;
  }
  get isCheckedOut() {
    return this._isCheckedOut;
  }
  get rating() {
    return this._ratings;
  }
  getAverageRating() {
    if (this._ratings.length == 0) {
      return -1;
    }
    return (
      this._ratings.reduce((acc, ra) => acc + ra, 0) / this._ratings.length
    );
  }
  toggleCheckOutStatus() {
    this._isCheckedOut = !this._isCheckedOut;
  }
  addRating(rate) {
    if (typeof rate === "number" && rate >= 0) {
      this._ratings.push(rate);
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
  }
  get author() {
    return this._author;
  }
  get pages() {
    return this._pages;
  }
}

class Movie extends Media {
  constructor(dir, title, run) {
    super(title);
    this._director = dir;
    this._runTime = run;
  }
  get director() {
    return this._director;
  }
  get runTime() {
    return this._runTime;
  }
}

class CD extends Media {
  constructor(art, title) {
    super(title);
    this._artist = art;
    this._songs = [];
  }
  get artist() {
    return this._artist;
  }
  get songs() {
    return this._songs;
  }
}
