function makeBigger() {
	var ta = document.getElementById("textArea");
	ta.style.fontSize = "24pt";
}

function applyFancyStyles() {
	var ta = document.getElementById("textArea");
	var fancy = document.getElementById("fancyShmancy");

	if (fancy.checked) {
		ta.style.fontWeight = "bold";
		ta.style.color = "blue";
		ta.style.textDecoration = "underline";
	} else {
		ta.style.fontWeight = "normal";
		ta.style.color = "";
		ta.style.textDecoration = "none";
	}
}

function moo() {
	var ta = document.getElementById("textArea");
	var original = ta.value;
	var upper = original.toUpperCase();
	var hadTrailingPeriod = /\.\s*$/.test(original.trim());

	var parts = upper.split(".");
	var segments = [];
	for (var i = 0; i < parts.length; i++) {
		var segment = parts[i].trim();
		if (segment === "") {
			continue;
		}
		var words = segment.split(/\s+/).filter(function (w) {
			return w.length > 0;
		});
		if (words.length === 0) {
			continue;
		}
		words[words.length - 1] = words[words.length - 1] + "-Moo";
		segments.push(words.join(" "));
	}

	var result = segments.join(". ");
	if (hadTrailingPeriod && result.length > 0) {
		result += ".";
	}
	ta.value = result;
}
