#include <stdio.h>
#include <string.h>

struct Livre {
    char titre[50];
    int pages;
};

int main(void) {
    struct Livre l;
    scanf("%49s %d", l.titre, &l.pages);
    printf("%s:%d:%zu\n", l.titre, l.pages, strlen(l.titre));
    return 0;
}
