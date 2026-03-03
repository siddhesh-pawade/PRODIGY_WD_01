
(function(){
	const navbar = document.getElementById('siteNavbar');
	const offset = 50; 

	function onScroll(){
		if(window.scrollY > offset){
			navbar.classList.add('scrolled');
		} else {
			navbar.classList.remove('scrolled');
		}
	}

	
	const links = document.querySelectorAll('.nav-links a');
	links.forEach(link => {
		link.addEventListener('mouseenter', () => link.classList.add('hovered'));
		link.addEventListener('mouseleave', () => link.classList.remove('hovered'));
		
		link.addEventListener('click', (e) => {
			const href = link.getAttribute('href');
			if(href && href.startsWith('#')){
				e.preventDefault();
				const target = document.querySelector(href);
				if(target) target.scrollIntoView({behavior:'smooth', block:'start'});
			}
		});
	});

	window.addEventListener('scroll', onScroll, {passive:true});
	
	onScroll();
})();
