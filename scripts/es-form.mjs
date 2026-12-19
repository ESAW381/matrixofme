// Emit the controls before first paint. JavaScript enables them once handlers are ready.
export function controls(mode) {
 if(mode==='guide')return '<button class="primary" type="button" disabled>Descargar la guía de ejercicios (PDF)</button><p role="status"></p>';
 const pairMode=mode==='pair';
 const labels=pairMode?['Fecha de nacimiento de A','Fecha de nacimiento de B']:['Tu fecha de nacimiento'];
 return '<form novalidate autocomplete="off" aria-label="'+(pairMode?'Compatibilidad':'Matriz del destino')+'">'+
 labels.map((label,i)=>'<label>'+label+'<input type="text" maxlength="32" inputmode="numeric" placeholder="DD/MM/AAAA" required aria-describedby="ptHint ptError"></label>').join('')+
 '<p id="ptHint">Introduce el día, mes y año (DD/MM/AAAA). Las fechas se quedan en este dispositivo.</p><p id="ptError" role="alert"></p>'+
 '<button disabled class="primary" type="submit">'+(pairMode?'Calcular compatibilidad':'Calcular mi matriz')+'</button> <button disabled type="button" data-demo>Ver ejemplo</button> <button disabled type="reset">Borrar</button></form><section hidden data-result></section>';
}
