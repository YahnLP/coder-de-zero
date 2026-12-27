#include <stdio.h>

int main(void) {
    int n, v[100];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &v[i]);
    int m = v[0];
    for (int i = 1; i < n; i++) if (v[i] > m) m = v[i];
    printf("%d\n", m);
    return 0;
}
