//Repeticoes com while
#include <stdio.h>

int main() {

    int numero;
    int contador = 0;

    while(1) {

        printf("Digite um numero (0 para sair): ");

        if(scanf("%d", &numero) != 1) {
            printf("Erro! Digite apenas numeros inteiros.\n");
            return 1;
        }

        if(numero == 0) {
        	printf("Programa encerrado!");
            break;
        }

        contador++;
    }

    printf("\nForam digitados %d numeros.\n", contador);

    return 0;
}

