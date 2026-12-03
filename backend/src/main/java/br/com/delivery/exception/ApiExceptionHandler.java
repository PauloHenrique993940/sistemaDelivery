package br.com.delivery.exception;
import org.springframework.http.*;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.*;
import java.time.Instant;
import java.util.*;
@RestControllerAdvice
public class ApiExceptionHandler {
 public record Erro(Instant timestamp,int status,String erro,String mensagem,Map<String,String> campos){}
 @ExceptionHandler(RegraNegocioException.class) ResponseEntity<Erro> regra(RegraNegocioException e){return ResponseEntity.status(e.getStatus()).body(new Erro(Instant.now(),e.getStatus().value(),e.getStatus().getReasonPhrase(),e.getMessage(),Map.of()));}
 @ExceptionHandler(MethodArgumentNotValidException.class) ResponseEntity<Erro> validacao(MethodArgumentNotValidException e){Map<String,String> campos=new LinkedHashMap<>();e.getBindingResult().getFieldErrors().forEach(x->campos.putIfAbsent(x.getField(),x.getDefaultMessage()));return ResponseEntity.badRequest().body(new Erro(Instant.now(),400,"Requisição inválida","Confira os campos informados.",campos));}
 @ExceptionHandler(Exception.class) ResponseEntity<Erro> geral(Exception e){return ResponseEntity.internalServerError().body(new Erro(Instant.now(),500,"Erro interno","Não foi possível concluir a operação.",Map.of()));}
}
