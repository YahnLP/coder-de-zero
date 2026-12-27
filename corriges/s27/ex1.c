#include <stdio.h>

int main(void) {
    int n, v[100], s = 0;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%d", &v[i]);
        s += v[i];
    }
    printf("%d\n", s);
    return 0;
}
