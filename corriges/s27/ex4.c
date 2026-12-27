#include <stdio.h>

int main(void) {
    char mot[100];
    scanf("%99s", mot);
    int n = 0;
    while (mot[n] != '\0') n++;
    printf("%d\n", n);
    return 0;
}
