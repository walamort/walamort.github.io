(function(root){'use strict';
const steps=[
 {title:'Reconoce Mi al aire',instruction:'Pulsa la cuerda 4 en el traste 0. Es la cuerda más grave de este bajo.',hint:'La cuerda 4 está abajo. El 0 está a la izquierda de la cejuela: no representa una posición para pisar.',string:4,fret:0},
 {title:'Reconoce La al aire',instruction:'Ahora pulsa la cuerda 3 en el traste 0. No cambies de traste: cambia de cuerda.',hint:'Cuenta las cuerdas desde arriba: 1, 2, 3, 4. Busca la tercera y vuelve al 0.',string:3,fret:0},
 {title:'Un traste, un semitono',instruction:'Desde Mi al aire, avanza un traste en la cuerda 4. ¿Dónde está Fa?',hint:'Entre Mi y Fa hay un semitono. Desde Mi al aire, un solo traste te lleva a Fa.',string:4,fret:1},
 {title:'Localiza Sol',instruction:'Sigue por la cuerda 4 hasta encontrar Sol. Piensa en Mi, Fa, Fa♯, Sol.',hint:'Cada traste sube un semitono. Cuenta tres trastes desde Mi al aire.',string:4,fret:3},
 {title:'La misma altura, otra cuerda',instruction:'Encuentra en la cuerda 4 la misma altura que La al aire de la cuerda 3.',hint:'En la cuerda 4: Mi, Fa, Fa♯, Sol, Sol♯, La. Recuerda contar el 0 como al aire.',string:4,fret:5}
];
function matches(index,string,fret){const step=steps[index];return !!step&&Number(string)===step.string&&Number(fret)===step.fret}
const api={steps,matches};if(typeof module==='object'&&module.exports)module.exports=api;else root.WalamortBassLesson=api;
})(typeof window==='object'?window:this);
