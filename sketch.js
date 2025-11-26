var groundHeight;
var mountain1;
var mountain2;
var tree;
var moon;
var sun;
var darkness;
var stars = [];
var daySky, nightSky;
var clouds = [];
var birds = [];

function setup() {
	createCanvas(800, 600);
	groundHeight = (height / 3) * 2;

	mountain1 = {
		x: 400,
		y: groundHeight,
		height: 320,
		width: 230
	};

	mountain2 = {
		x: 550,
		y: groundHeight,
		height: 200,
		width: 130
	};

	tree = {
		x: 150,
		y: groundHeight + 20,
		trunkWidth: 40,
		trunkHeight: 150,
		canopyWidth: 120,
		canopyHeight: 100
	};

	sun = {
		x: 150,
		y: 70,
		initialY: 70, // original positon
		diameter: 80
	};

	moon = {
		x: 150,
		y: 10,
		diameter: 90,
		brightness: 0
	};

	// darkness
	darkness = 0;

	// colour for time
	daySky = color(150, 200, 255);
	nightSky = color(10, 20, 60);

	// stsrs
	for (var i = 0; i < 150; i++) {
		stars.push({
			x: random(width),
			y: random(0, groundHeight - 50),
			size: random(1, 3)
		});
	}

	// clods
	for (var i = 0; i < 8; i++) {
		clouds.push({
			x: random(-200, width),
			y: random(30, groundHeight - 220),
			scale: random(0.6, 1.4),
			speed: random(0.2, 1.0),
			w: random(80, 200)
		});
	}

	// birds
	for (var i = 0; i < 12; i++) {
		birds.push({
			x: random(-200, width),
			y: random(50, groundHeight - 300),
			speed: random(1, 3),
			size: random(8, 14)
		});
	}
}

function draw()
{
	// move mouse left ->night, move right day
	darkness = map(mouseX, 0, width, 180, 0);
	darkness = constrain(darkness, 0, 180);

	// make sun move vertically:
	var sunBottom = height + sun.diameter;
	sun.y = map(mouseX, 0, width, sunBottom, sun.initialY);
	// sun not going further than original position
	sun.y = Math.max(sun.y, sun.initialY);

	var sunAlpha = map(darkness, 0, 180, 255, 0);
	sunAlpha = constrain(sunAlpha, 0, 255);

	// moon brightness 
	moon.brightness = map(darkness, 0, 180, 0, 255);
	moon.brightness = constrain(moon.brightness, 0, 255);

	// sky colour 
	var t = darkness / 180.0;
	var skyCol = lerpColor(daySky, nightSky, t);
	background(skyCol);
	noStroke();

	// clouds
	var cloudAlpha = map(darkness, 0, 180, 230, 90); // dimmer at night
	cloudAlpha = constrain(cloudAlpha, 50, 255);
	for (var c = 0; c < clouds.length; c++) {
		var cl = clouds[c];
		cl.x += cl.speed;
		if (cl.x > width + cl.w + 50) cl.x = -cl.w - 50;
		push();
		noStroke();
		fill(255, 255, 255, cloudAlpha);
		translate(cl.x, cl.y);
		scale(cl.scale);
		// cloud shapes
		ellipse(0, 0, cl.w * 0.6, cl.w * 0.4);
		ellipse(cl.w * 0.3, -cl.w * 0.1, cl.w * 0.6, cl.w * 0.4);
		ellipse(cl.w * 0.6, 0, cl.w * 0.5, cl.w * 0.3);
		pop();
	}

	// sun 
	fill(255, 255, 0, sunAlpha);
	ellipse(sun.x, sun.y, sun.diameter);

	// gorund
	fill(70, 200, 0);
	rect(0, groundHeight, width, height - groundHeight);

	// mountains
	fill(120);
	triangle(mountain1.x, mountain1.y,
		mountain1.x + mountain1.width, mountain1.y,
		mountain1.x + (mountain1.width / 2), mountain1.y - mountain1.height);

	triangle(mountain2.x, mountain2.y,
		mountain2.x + mountain2.width, mountain2.y,
		mountain2.x + (mountain2.width / 2), mountain2.y - mountain2.height);

	// tree
	fill(139, 69, 19);
	rect(tree.x, tree.y - tree.trunkHeight, tree.trunkWidth, tree.trunkHeight);
	fill(34, 139, 34);
	ellipse(tree.x + (tree.trunkWidth / 2), tree.y - tree.trunkHeight, tree.canopyWidth, tree.canopyHeight);

	// overlay for night
	fill(10, 20, 60, darkness);
	rect(0, 0, width, height);

	// stars
	var starAlpha = map(darkness, 0, 180, 0, 255);
	starAlpha = constrain(starAlpha, 0, 255);
	fill(255, 255, 200, starAlpha);
	noStroke();
	for (var i = 0; i < stars.length; i++) {
		var s = stars[i];
		ellipse(s.x, s.y, s.size, s.size);
	}

	// moon 
	fill(255, 255, 240, moon.brightness);
	ellipse(moon.x + 500, moon.y + 50, moon.diameter);

	// birds
	var birdAlpha = map(darkness, 0, 180, 255, 0);
	birdAlpha = constrain(birdAlpha, 0, 255);
	if (birdAlpha > 3) {
		stroke(20, 20, 20, birdAlpha);
		strokeWeight(2);
		noFill();
		for (var b = 0; b < birds.length; b++) {
			var bd = birds[b];
			bd.x += bd.speed;
			if (bd.x > width + 30) bd.x = -30;
			// bird
			var sx = bd.x;
			var sy = bd.y;
			var s = bd.size;
			// flapping effect
			var flap = sin((frameCount * 0.1) + b) * (s * 0.1);
			line(sx, sy + flap, sx + s * 0.6, sy - (s * 0.2) + flap);
			line(sx + s * 0.6, sy - (s * 0.2) + flap, sx + s * 1.2, sy + flap);
		}
		noStroke();
	}
}