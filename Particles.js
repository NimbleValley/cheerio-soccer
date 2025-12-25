function CheerioMoving(r, b) {
	this.x = windowWidth;
	this.y = windowHeight / 1.15;
	this.r = r;
	this.b = b;
	this.done = false;

	this.update = function() {
		this.x -= windowWidth / 300;
		this.y = windowHeight / 1.15;
		if (abs(this.x - windowWidth / 2) < windowWidth / 10) {
			this.y = map(abs(this.x - windowWidth / 2), 0, windowWidth / 10, windowHeight / 1.3, windowHeight / 1.15);
		}
	}

	this.render = function() {
		noFill();
		stroke(this.r, 0, this.b);
		ellipse(this.x, this.y, windowWidth / 40, windowWidth / 40);
	}
}

function Cloud(dir, x, y) {
	this.x = x;
	this.y = y;
	this.dir = dir * (random(0.5, 1.5));
	this.done = false;
	this.style = round(random(0, 5));
	this.d = 255;
	this.hit = false;
	this.render = function() {
		strokeWeight((windowWidth / 100) + map(this.d, 0, 255, 50, 0));
		stroke(255, 255, 255, this.d);
		if (this.hit)
			this.d -= 10;
		if (this.style == 0) {
			line(this.x - windowWidth / 100, this.y, this.x - windowWidth / 6, this.y);
			if (checkLine(this.x - windowWidth / 100, this.y, this.x - windowWidth / 6, this.y))
				this.hit = true;
		} else if (this.style == 1) {
			line(this.x - windowWidth / 100, this.y, this.x - windowWidth / 6, this.y);
			if (checkLine(this.x - windowWidth / 100, this.y, this.x - windowWidth / 6, this.y))
				this.hit = true;
			line(this.x - windowWidth / 50, this.y - windowWidth / 105, this.x - windowWidth / 7, this.y - windowWidth / 105);
			if (checkLine(this.x - windowWidth / 50, this.y - windowWidth / 105, this.x - windowWidth / 7, this.y - windowWidth / 105))
				this.hit = true;
		} else if (this.style == 2) {
			line(this.x - windowWidth / 70, this.y, this.x - windowWidth / 6, this.y);
			if (checkLine(this.x - windowWidth / 70, this.y, this.x - windowWidth / 6, this.y))
				this.hit = true;
			line(this.x - windowWidth / 20, this.y - windowWidth / 105, this.x - windowWidth / 4, this.y - windowWidth / 105);
			if (checkLine(this.x - windowWidth / 20, this.y - windowWidth / 105, this.x - windowWidth / 4, this.y - windowWidth / 105))
				this.hit = true;
		} else if (this.style == 3) {
			line(this.x - windowWidth / 70, this.y - windowWidth / 105, this.x - windowWidth / 9, this.y - windowWidth / 105);
			if (checkLine(this.x - windowWidth / 70, this.y - windowWidth / 105, this.x - windowWidth / 9, this.y - windowWidth / 105))
				this.hit = true;
			line(this.x - windowWidth / 70, this.y, this.x - windowWidth / 4, this.y);
			if (checkLine(this.x - windowWidth / 70, this.y, this.x - windowWidth / 4, this.y))
				this.hit = true;
		} else if (this.style == 4) {
			line(this.x - windowWidth / 5, this.y, this.x, this.y);
			if (checkLine(this.x - windowWidth / 5, this.y, this.x, this.y))
				this.hit = true;
			line(this.x - windowWidth / 20, this.y - windowWidth / 105, this.x - windowWidth / 4, this.y - windowWidth / 105);
			if (checkLine(this.x - windowWidth / 20, this.y - windowWidth / 105, this.x - windowWidth / 4, this.y - windowWidth / 105))
				this.hit = true;
		} else if (this.style == 5) {
			line(this.x - windowWidth / 100, this.y, this.x - windowWidth / 20, this.y);
			if (checkLine(this.x - windowWidth / 100, this.y, this.x - windowWidth / 20, this.y))
				this.hit = true;
		}
	}

	this.update = function() {
		if (this.d < 0)
			this.done = true;
		this.x += this.dir;
		if (this.x - windowWidth / 6 > windowWidth && this.dir > 1)
			this.done = true;
		else if (this.x + windowWidth / 6 < 0 && this.dir < 1)
			this.done = true;
	}
}

function checkLine(x1, y1, x2, y2) {
	if (ballX + windowWidth / 90 > x1 && ballX - windowWidth / 90 < x2) {
		if (abs(ballY - y1) < windowWidth / 90) {
			ballYVel *= -1;
			ballY += ballYVel;
			ballXVel = random(windowWidth / -100, windowWidth / 100);
			return true;
		}
	}
	if (ballX < x1 && ballX > x2) {
		if (abs(ballY - y1) < windowWidth / 90) {
			ballYVel *= -1;
			ballY += ballYVel;
			ballXVel = random(windowWidth / -100, windowWidth / 100);
			return true;
		}
	}
}