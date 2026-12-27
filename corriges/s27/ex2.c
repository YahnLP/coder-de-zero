#include <stdio.h>

void echanger(int *a, int *b) {
    int t = *a;
    *a = *b;
    *b = t;
}

int main(void) {
    int a, b;
    scanf("%d %d", &a, &b);
    echanger(&a, &b);
    printf("%d %d\n", a, b);
    return 0;
}
