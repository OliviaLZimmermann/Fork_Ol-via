<h1 align="center">Melhorias à serem feitas</h1>

- Acrescentar uma parte para elementos não validados, para verificar se todos os elementos nas horas, minutos e segundos existem, evitando bugs no relógio.

Como, por exemplo:
   ```bash
    if (!horas || !minutos || !segundos) {
      console.error('Elementos do relógio não encontrados.');
      return;
    }
```
Dessa maneira, ele irá retirar qualquer elemento que não faça parte de um relógio digital.
