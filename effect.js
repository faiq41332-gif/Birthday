// Particle effect function
function createParticles(x, y, count = 15) {
	const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8', '#F7DC6F', '#BB8FCE'];
	for (let i = 0; i < count; i++) {
		const particle = document.createElement('div');
		particle.className = 'particle';
		const angle = (Math.PI * 2 * i) / count;
		const velocity = 50 + Math.random() * 100;
		const tx = Math.cos(angle) * velocity;
		const ty = Math.sin(angle) * velocity;
		particle.style.setProperty('--tx', tx + 'px');
		particle.style.setProperty('--ty', ty + 'px');
		particle.style.left = x + 'px';
		particle.style.top = y + 'px';
		particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
		particle.style.width = (5 + Math.random() * 10) + 'px';
		particle.style.height = particle.style.width;
		document.body.appendChild(particle);
		setTimeout(() => particle.remove(), 3000);
	}
}

// Configurable timing (milliseconds)
const TURN_ON_DELAY = 2000; // change this value to adjust how long after turning on lights the next action appears

// Confetti, ripple, and sparkle helpers
function createConfetti(x, y, count = 20) {
  const colors = ['#FF6B6B','#4ECDC4','#45B7D1','#FFA07A','#F7DC6F','#BB8FCE','#FFD166'];
  for (let i=0;i<count;i++){
    const el = document.createElement('div');
    el.className = 'confetti';
    el.style.background = colors[Math.floor(Math.random()*colors.length)];
    el.style.left = (x + (Math.random()*60-30)) + 'px';
    el.style.top = (y + (Math.random()*30-15)) + 'px';
    el.style.width = (6 + Math.random()*10) + 'px';
    el.style.height = (8 + Math.random()*12) + 'px';
    el.style.transform = 'rotate(' + (Math.random()*360) + 'deg)';
    document.body.appendChild(el);
    setTimeout(()=> el.remove(), 3200);
  }
}

function createSparkles(containerX, containerY, count = 12) {
  for (let i=0;i<count;i++){
    const s = document.createElement('div');
    s.className = 'sparkle';
    const dx = (Math.random()*150 - 75);
    const dy = (Math.random()*60 - 30);
    s.style.left = (containerX + dx) + 'px';
    s.style.top = (containerY + dy) + 'px';
    document.body.appendChild(s);
    setTimeout(()=> s.remove(), 1000);
  }
}

// Button ripple helper
function attachButtonRipples() {
  document.querySelectorAll('.btn-primary').forEach(btn=>{
    btn.addEventListener('click', function (e) {
      const rect = btn.getBoundingClientRect();
      const ripple = document.createElement('span');
      ripple.className = 'ripple';
      const size = Math.max(rect.width, rect.height);
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = (e.clientX - rect.left - size/2) + 'px';
      ripple.style.top = (e.clientY - rect.top - size/2) + 'px';
      btn.appendChild(ripple);
      setTimeout(()=> ripple.remove(), 650);
    });
  });
}

// Floating lights initializer
function createFloatingLights(count = 12) {
  const container = document.createElement('div');
  container.className = 'floating-lights';
  for (let i=0;i<count;i++) {
    const d = document.createElement('div');
    d.className = 'dot';
    d.style.left = (Math.random()*100) + '%';
    d.style.top = (Math.random()*90) + '%';
    d.style.width = (4 + Math.random()*10) + 'px';
    d.style.height = d.style.width;
    d.style.background = 'rgba(255,255,255,' + (0.03 + Math.random()*0.08) + ')';
    d.style.animationDuration = (6 + Math.random()*6) + 's';
    d.style.animationDelay = (Math.random()*4) + 's';
    container.appendChild(d);
  }
  document.body.appendChild(container);
}

$(window).load(function(){
	$('.loading').fadeOut('fast');
	$('.container').fadeIn('fast');
});
$('document').ready(function(){
		// initialize ripples and subtle floating lights
		attachButtonRipples();
		createFloatingLights(14);
		var vw;
		$(window).resize(function(){
			 vw = $(window).width()/2;
			$('#b1,#b2,#b3,#b4,#b5,#b6,#b7').stop();
			$('#b11').animate({top:240, left: vw-350},500);
			$('#b22').animate({top:240, left: vw-250},500);
			$('#b33').animate({top:240, left: vw-150},500);
			$('#b44').animate({top:240, left: vw-50},500);
			$('#b55').animate({top:240, left: vw+50},500);
			$('#b66').animate({top:240, left: vw+150},500);
			$('#b77').animate({top:240, left: vw+250},500);
		});

	$('#turn_on').click(function(){
		createParticles($(window).width()/2, $(window).height()/2, 20);
		$('#bulb_yellow').addClass('bulb-glow-yellow');
		$('#bulb_red').addClass('bulb-glow-red');
		$('#bulb_blue').addClass('bulb-glow-blue');
		$('#bulb_green').addClass('bulb-glow-green');
		$('#bulb_pink').addClass('bulb-glow-pink');
		$('#bulb_orange').addClass('bulb-glow-orange');
		$('body').addClass('peach');
		$(this).fadeOut('slow').delay(TURN_ON_DELAY).promise().done(function(){
			$('#play').fadeIn('slow');
		});
	});
	$('#play').click(function(){
		createParticles($(window).width()/2, $(window).height()/2, 20);
		var audio = $('.song')[0];
        audio.play();
        $('#bulb_yellow').addClass('bulb-glow-yellow-after');
		$('#bulb_red').addClass('bulb-glow-red-after');
		$('#bulb_blue').addClass('bulb-glow-blue-after');
		$('#bulb_green').addClass('bulb-glow-green-after');
		$('#bulb_pink').addClass('bulb-glow-pink-after');
		$('#bulb_orange').addClass('bulb-glow-orange-after');
		$('body').css('backgroud-color','#FFF');
		$('body').addClass('peach-after');
		$(this).fadeOut('slow').delay(6000).promise().done(function(){
			$('#bannar_coming').fadeIn('slow');
		});
	});

	$('#bannar_coming').click(function(){
		createConfetti($(window).width()/2, 80, 30);
		createParticles($(window).width()/2, 100, 15);
		$('.bannar').addClass('bannar-come');
		$(this).fadeOut('slow').delay(6000).promise().done(function(){
			$('#balloons_flying').fadeIn('slow');
		});
	});

	function loopOne() {
		var randleft = 1000*Math.random();
		var randtop = 500*Math.random();
		$('#b1').animate({left:randleft,bottom:randtop},10000,function(){
			loopOne();
		});
	}
	function loopTwo() {
		var randleft = 1000*Math.random();
		var randtop = 500*Math.random();
		$('#b2').animate({left:randleft,bottom:randtop},10000,function(){
			loopTwo();
		});
	}
	function loopThree() {
		var randleft = 1000*Math.random();
		var randtop = 500*Math.random();
		$('#b3').animate({left:randleft,bottom:randtop},10000,function(){
			loopThree();
		});
	}
	function loopFour() {
		var randleft = 1000*Math.random();
		var randtop = 500*Math.random();
		$('#b4').animate({left:randleft,bottom:randtop},10000,function(){
			loopFour();
		});
	}
	function loopFive() {
		var randleft = 1000*Math.random();
		var randtop = 500*Math.random();
		$('#b5').animate({left:randleft,bottom:randtop},10000,function(){
			loopFive();
		});
	}

	function loopSix() {
		var randleft = 1000*Math.random();
		var randtop = 500*Math.random();
		$('#b6').animate({left:randleft,bottom:randtop},10000,function(){
			loopSix();
		});
	}
	function loopSeven() {
		var randleft = 1000*Math.random();
		var randtop = 500*Math.random();
		$('#b7').animate({left:randleft,bottom:randtop},10000,function(){
			loopSeven();
		});
	}

	$('#balloons_flying').click(function(){
		createParticles($(window).width()/2, $(window).height()/2, 25);
		$('.balloon-border').animate({top:-500},8000);
		$('#b1,#b4,#b5,#b7').addClass('balloons-rotate-behaviour-one');
		$('#b2,#b3,#b6').addClass('balloons-rotate-behaviour-two');
		loopOne();
		loopTwo();
		loopThree();
		loopFour();
		loopFive();
		loopSix();
		loopSeven();
		
		$(this).fadeOut('slow').delay(5000).promise().done(function(){
			$('#cake_fadein').fadeIn('slow');
		});
	});	

	$('#cake_fadein').click(function(){
		createParticles($(window).width()/2, $(window).height()/2, 20);
		$('.cake').fadeIn('slow');
		createSparkles($(window).width()/2, $(window).height()/2, 18);
		createConfetti($(window).width()/2, $(window).height()/2, 18);
		$(this).fadeOut('slow').delay(3000).promise().done(function(){
			$('#light_candle').fadeIn('slow');
		});
	});

	$('#light_candle').click(function(){
		createParticles($(window).width()/2, $(window).height()/3, 30);
		$('.fuego').fadeIn('slow');
		$(this).fadeOut('slow').promise().done(function(){
			$('#wish_message').fadeIn('slow');
		});
	});

		
	$('#wish_message').click(function(){
		createParticles($(window).width()/2, $(window).height()/2, 30);
		 vw = $(window).width()/2;

		$('#b1,#b2,#b3,#b4,#b5,#b6,#b7').stop();
		$('#b1').attr('id','b11');
		$('#b2').attr('id','b22')
		$('#b3').attr('id','b33')
		$('#b4').attr('id','b44')
		$('#b5').attr('id','b55')
		$('#b6').attr('id','b66')
		$('#b7').attr('id','b77')
		$('#b11').animate({top:240, left: vw-350},500);
		$('#b22').animate({top:240, left: vw-250},500);
		$('#b33').animate({top:240, left: vw-150},500);
		$('#b44').animate({top:240, left: vw-50},500);
		$('#b55').animate({top:240, left: vw+50},500);
		$('#b66').animate({top:240, left: vw+150},500);
		$('#b77').animate({top:240, left: vw+250},500);
		$('.balloons').css('opacity','0.9');
		$('.balloons h2').fadeIn(3000);
		$(this).fadeOut('slow').delay(3000).promise().done(function(){
			$('#story').fadeIn('slow');
		});
	});
	
	$('#story').click(function(){
		createParticles($(window).width()/2, $(window).height()/2, 20);
		$(this).fadeOut('slow');
		$('.cake').fadeOut('fast').promise().done(function(){
			$('.message').fadeIn('slow');
		});
		
		var i;

		function msgLoop (i) {
			$("p:nth-child("+i+")").fadeOut('slow').delay(800).promise().done(function(){
			i=i+1;
			$("p:nth-child("+i+")").fadeIn('slow').delay(1000);
			if(i==50){
				$("p:nth-child(49)").fadeOut('slow').promise().done(function () {
					$('.cake').fadeIn('fast');
				});
				
			}
			else{
				msgLoop(i);
			}			

		});
		}
		
		msgLoop(0);
		
	});
});

//alert('hello');