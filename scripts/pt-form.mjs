// Emit the controls before first paint. JavaScript enables them once handlers are ready.
export function controls(mode) {
 if(mode==='guide')return '<button class="primary" type="button" disabled>Baixar o caderno de exercícios (PDF)</button><p role="status"></p>';
 const pairMode=mode==='pair';
 const labels=pairMode?['Data de nascimento da pessoa 1','Data de nascimento da pessoa 2']:['Sua data de nascimento'];
 return '<form novalidate autocomplete="off" aria-label="'+(pairMode?'Compatibilidade':'Matriz do Destino')+'">'+
 labels.map((label,i)=>'<label>'+label+'<input type="text" maxlength="32" inputmode="numeric" placeholder="DD/MM/AAAA" required aria-describedby="ptHint ptError"></label>').join('')+
 '<p id="ptHint">Digite dia, mês e ano (DD/MM/AAAA). As datas ficam neste dispositivo.</p><p id="ptError" role="alert"></p>'+
 '<button disabled class="primary" type="submit">'+(pairMode?'Calcular compatibilidade':'Calcular minha matriz')+'</button> <button disabled type="button" data-demo>Ver exemplo</button> <button disabled type="reset">Limpar</button></form><section hidden data-result></section>';
}
