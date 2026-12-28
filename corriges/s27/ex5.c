#include <stdio.h>

int main(void) {
    int n, total = 0;
    scanf("%d", &n);
    for (int i = 2; i <= n; i += 2) {
        total += i;
    }
    printf("%d\n", total);
    return 0;
}
