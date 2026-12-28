#include <stdio.h>

#define LARGEUR 20

int main(void) {
    for (int etape = 0; etape <= 4; etape++) {
        printf("[");
        for (int place = 0; place < LARGEUR; place++) {
            putchar(place < etape * LARGEUR / 4 ? '#' : '.');
        }
        printf("]\n");
    }
    return 0;
}
