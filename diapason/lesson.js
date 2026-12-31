(()=>{'use strict';
const $=id=>document.getElementById(id),panel=$('bassLesson');if(!panel)return;
const model=window.WalamortBassLesson,F=window.WalamortFretboard;if(!model||!F)return;
let active=false,index=0,complete=false,helped=new Set(),attempts=0;
const buttons=()=>$('fretBoard').querySelectorAll('.neck-note');
function clearMarks(){for(const b of buttons())b.classList.remove('lesson-found','lesson-hint')}
function finish(stopAudio=true){active=false;complete=false;clearMarks();$('lessonBody').hidden=true;$('lessonStart').disabled=false;if(stopAudio)window.WalamortSound.stop()}
function message(text){$('lessonFeedback').textContent=text}
function show(){complete=false;clearMarks();const step=model.steps[index];$('lessonStep').textContent='Paso '+(index+1)+' de '+model.steps.length+' · '+step.title;$('lessonInstruction').textContent=step.instruction;$('lessonHintText').textContent='';$('lessonNext').disabled=true;$('lessonNext').textContent=index===model.steps.length-1?'Cerrar la práctica':'Siguiente paso';$('lessonHelp').disabled=false;$('lessonProgress').value=index;message('Elige una posición en el diapasón. Puedes repetirla para escucharla.')}
function begin(){
 $('exploreFret').click();$('fretInstrument').value='bass';$('fretInstrument').dispatchEvent(new Event('change',{bubbles:true}));$('labels').checked=true;$('labels').dispatchEvent(new Event('change',{bubbles:true}));
 index=0;attempts=0;helped=new Set();active=true;$('lessonBody').hidden=false;$('lessonStart').disabled=true;show();$('lessonStep').focus();
}
function noteClicked(event){if(!active||complete)return;const button=event.target.closest?.('.neck-note');if(!button)return;attempts++;const string=Number(button.dataset.string),fret=Number(button.dataset.fret),step=model.steps[index];
 if(model.matches(index,string,fret)){complete=true;clearMarks();button.classList.add('lesson-found');const midi=F.tunings.bass[string-1]+fret;message('Correcto: cuerda '+string+', '+(fret===0?'al aire':'traste '+fret)+', '+F.name(midi,'es')+'. Escucha y repite en tu instrumento si lo tienes.');$('lessonProgress').value=index+1;$('lessonNext').disabled=false;$('lessonHelp').disabled=true;
 }else{const midi=F.tunings.bass[string-1]+fret;message('Esa posición es '+F.name(midi,'es')+'. Busca la cuerda '+step.string+' y el lugar que pide el paso. Puedes intentarlo otra vez o pedir una pista.');}
}
$('lessonStart').onclick=begin;
$('lessonHelp').onclick=()=>{if(!active||complete)return;helped.add(index);$('lessonHintText').textContent=model.steps[index].hint;for(const b of buttons())if(model.matches(index,b.dataset.string,b.dataset.fret))b.classList.add('lesson-hint')};
$('lessonNext').onclick=()=>{if(!active||!complete)return;window.WalamortSound.stop();if(index<model.steps.length-1){index++;show();$('lessonStep').focus()}else{active=false;clearMarks();$('lessonInstruction').textContent='Completaste los cinco objetivos. Ahora intenta Mi al aire → Fa → Sol → La en la cuerda 4, y compara ese La con la cuerda 3 al aire.';message('Práctica terminada · '+attempts+' selecciones · '+helped.size+' '+(helped.size===1?'paso':'pasos')+' con ayuda. Puedes reiniciar y buscar con menos pistas; no es una evaluación de técnica ni de audición.');$('lessonNext').disabled=true;$('lessonHelp').disabled=true;$('lessonStart').disabled=false;}};
$('lessonExit').onclick=()=>finish();
$('fretBoard').addEventListener('click',noteClicked);
for(const id of ['fretInstrument','root','scale'])$(id).addEventListener('change',()=>{if(active)finish()});
for(const id of ['beginFret','exploreFret'])$(id).addEventListener('click',()=>{if(active)finish(false)});
document.addEventListener('fretboard:drawn',()=>{if(!active)return;clearMarks();const step=model.steps[index];if(complete||helped.has(index))for(const b of buttons())if(model.matches(index,b.dataset.string,b.dataset.fret))b.classList.add(complete?'lesson-found':'lesson-hint')});
})();
