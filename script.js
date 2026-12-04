'use strict';
// Add your URL here (for example a Telegram link or mailto: address).
const CONTACT_URL = 'https://t.me/frensismac';
const contact = document.querySelector('.contact');
if(CONTACT_URL.trim()) contact.href=CONTACT_URL.trim();
else contact.addEventListener('click',e=>e.preventDefault());
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const character = document.querySelector('.character');
const video = character.querySelector('video');
let manuallyPaused = false;
function playCharacter(){if(motion.matches || manuallyPaused) return;video.play().then(()=>{character.classList.remove('is-still');character.setAttribute('aria-label','Pause animation');character.setAttribute('aria-pressed','false')}).catch(()=>{character.classList.add('is-still');character.setAttribute('aria-label','Play animation');character.setAttribute('aria-pressed','true')})}
function updateMotion(){if(motion.matches){video.pause();character.classList.add('is-still');character.setAttribute('aria-label','Static character illustration');character.setAttribute('aria-disabled','true');}else{character.removeAttribute('aria-disabled');playCharacter()}}
character.addEventListener('click',()=>{if(motion.matches)return;if(video.paused){manuallyPaused=false;playCharacter()}else{manuallyPaused=true;video.pause();character.setAttribute('aria-label','Play animation');character.setAttribute('aria-pressed','true')}});
video.addEventListener('error',()=>character.classList.add('is-still'));
if(motion.addEventListener)motion.addEventListener('change',updateMotion);else motion.addListener(updateMotion);
updateMotion();
const works=[...document.querySelectorAll('.work')];const dialog=document.querySelector('.lightbox');const large=dialog.querySelector('img');let active=0,previousFocus;
function showWork(i){active=(i+works.length)%works.length;const img=works[active].querySelector('img');large.src=img.getAttribute('src');large.alt=img.alt;dialog.setAttribute('aria-label',`Work ${active+1} of ${works.length}: ${img.alt}`)}
works.forEach((work,i)=>work.addEventListener('click',()=>{previousFocus=work;showWork(i);if(!dialog.open){dialog.showModal();document.body.classList.add('modal-open')}dialog.querySelector('.close').focus()}));
dialog.querySelector('.close').addEventListener('click',()=>dialog.close());dialog.querySelector('.previous').addEventListener('click',()=>showWork(active-1));dialog.querySelector('.next').addEventListener('click',()=>showWork(active+1));dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});dialog.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();showWork(active+1)}if(e.key==='ArrowLeft'){e.preventDefault();showWork(active-1)}});dialog.addEventListener('close',()=>{document.body.classList.remove('modal-open');large.removeAttribute('src');if(previousFocus)previousFocus.focus()});
