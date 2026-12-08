import { AfterViewInit, Component, ElementRef, OnDestroy, ViewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';


interface Review {
  author: string; 
  text: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})

export class HomeComponent implements AfterViewInit, OnDestroy {
  menuAperto = false;
  isLoading = true;
  showSplash = true;
  isDraggingReviews = false;
  @ViewChild('reviewsViewport') private reviewsViewport?: ElementRef<HTMLElement>;
  private reviewInterval?: ReturnType<typeof setInterval>;
  private reviewDragStartX: number | null = null;
  private reviewDragStartScrollLeft = 0;
  private reviewScrollDirection = 1;

  ngOnInit(): void {
    setTimeout(() => {
      this.isLoading = false;

      setTimeout(() => {
        this.showSplash = false;
      }, 800);

    }, 3000);

  }

  ngAfterViewInit(): void {
    this.reviewInterval = setInterval(() => this.scrollReviews(), 2000);
  }

  ngOnDestroy(): void {
    if (this.reviewInterval) {
      clearInterval(this.reviewInterval);
    }
  }

  scrollToSection(event: MouseEvent, sectionId: string): void {
    const section = document.getElementById(sectionId);
    this.menuAperto = false;
    

    if (!section) {
      return;
    }

    event.preventDefault();
    section.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  oggi = this.getDataOggi();

  getDataOggi(): string {

    const oggi = new Date();

    return oggi.toLocaleDateString('it-IT', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      
    });

  }

  reviews: Review[] = [
    {
      author: 'Matteo R.',
      text: 'Ottima cucina, piatti curati e servizio molto cordiale.'
    },
    {
      author: 'Laura M.',
      text: 'Ambiente accogliente e ingredienti di qualità. Torneremo sicuramente.'
    },
    {
      author: 'Francesco T.',
      text: 'Una bella esperienza, con piatti gustosi e personale gentile.'
    },
    {
      author: 'Laura M.',
      text: 'Ottimo rapporto qualità-prezzo e cucina tradizionale.'
    },
    {
      author: 'Giovanni P.',
      text: 'Tutto molto buono, dall’antipasto al dolce.'
    }
  ];

  private scrollReviews(): void {
    const viewport = this.reviewsViewport?.nativeElement;
    const track = viewport?.firstElementChild;
    const firstCard = track?.firstElementChild;

    if (!(viewport && track instanceof HTMLElement && firstCard instanceof HTMLElement)) {
      return;
    }

    const maxScroll = viewport.scrollWidth - viewport.clientWidth;
    if (maxScroll <= 0) {
      return;
    }

    if (this.reviewScrollDirection > 0 && viewport.scrollLeft >= maxScroll - 1) {
      this.reviewScrollDirection = -1;
    } else if (this.reviewScrollDirection < 0 && viewport.scrollLeft <= 1) {
      this.reviewScrollDirection = 1;
    }

    const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 0;
    viewport.scrollBy({
      left: this.reviewScrollDirection * (firstCard.offsetWidth + gap),
      behavior: 'smooth'
    });
  }

  startReviewDrag(event: PointerEvent): void {
    const slider = event.currentTarget;
    if (
      event.isPrimary
      && (event.pointerType !== 'mouse' || event.button === 0)
      && slider instanceof HTMLElement
    ) {
      this.reviewDragStartX = event.clientX;
      this.reviewDragStartScrollLeft = slider.scrollLeft;
      this.isDraggingReviews = true;
      slider.setPointerCapture(event.pointerId);
    }
  }

  moveReviewDrag(event: PointerEvent): void {
    if (this.reviewDragStartX === null || !(event.currentTarget instanceof HTMLElement)) {
      return;
    }

    event.preventDefault();
    event.currentTarget.scrollLeft =
      this.reviewDragStartScrollLeft - (event.clientX - this.reviewDragStartX);
  }

  endReviewDrag(): void {
    this.reviewDragStartX = null;
    this.isDraggingReviews = false;
  }

  cancelReviewDrag(): void {
    this.reviewDragStartX = null;
    this.isDraggingReviews = false;
  }
  

  annoCorrente = new Date().getFullYear();

}
