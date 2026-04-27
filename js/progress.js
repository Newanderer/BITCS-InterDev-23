class Progress {
  constructor(username, scene, page, year, month, date, hour, minute) {
    this.username = username;
    this.scene = scene;
    this.page = page;
    this.year = year;
    this.month = month;
    this.date = date;
    this.hour = hour;
    this.minute = minute;
    this.saveFileKey = `Visual_Novel_SaveFile_${username}`;
  }

  save() {
    window.localStorage.setItem(this.saveFileKey, JSON.stringify({
      scene: this.scene,
      page: this.page,
      year: this.year,
      month: this.month,
      date: this.date,
      hour: this.hour,
      minute: this.minute
    }));
  }

  nowProgress() {
    return JSON.stringify({
      scene: this.scene,
      page: this.page,
      year: this.year,
      month: this.month,
      date: this.date,
      hour: this.hour,
      minute: this.minute
    });
  }

  getSaveFile() {
    if (!window.localStorage) {
      return null;
    }

    const file = window.localStorage.getItem(this.saveFileKey);
    return file ? JSON.parse(file) : null;
  }

  load() {
    const file = this.getSaveFile();
    if (file) {
      this.scene = file.scene;
      this.page = file.page;
      this.year = file.year;
      this.month = file.month;
      this.date = file.date;
      this.hour = file.hour;
      this.minute = file.minute;
    }
  }

  setWhereToContinue() {
    window.localStorage.setItem("visual_novel_whereToContinue", JSON.stringify({
      username: this.username,
      scene: this.scene,
      page: this.page,
      year: this.year,
      month: this.month,
      date: this.date,
      hour: this.hour,
      minute: this.minute
    }));
  }
}