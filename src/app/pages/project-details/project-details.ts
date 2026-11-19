import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import {
  Component,
  DestroyRef,
  OnDestroy,
  PLATFORM_ID,
  computed,
  inject,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PROJECTS } from '../../data/projects';

@Component({
  selector: 'app-project-details',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './project-details.html',
  styleUrl: './project-details.scss',
})
export class ProjectDetailsComponent implements OnDestroy {
  private readonly route = inject(ActivatedRoute);
  private readonly destroyRef = inject(DestroyRef);
  private readonly document = inject(DOCUMENT);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  readonly project = signal(PROJECTS[0]);
  readonly currentImageIndex = signal(0);
  readonly lightboxOpen = signal(false);
  readonly slideDirection = signal<'next' | 'prev'>('next');

  readonly screenshots = computed(() => this.project().screenshots ?? []);
  readonly currentImage = computed(() => this.screenshots()[this.currentImageIndex()]);

  private autoPlayTimer: ReturnType<typeof setInterval> | null = null;
  private readonly AUTO_PLAY_DELAY = 3000; // 3 ثوانٍ

  constructor() {
    this.route.paramMap.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((params) => {
      const id = Number(params.get('id'));
      const selectedProject = PROJECTS.find((p) => p.id === id);

      if (selectedProject) {
        this.project.set(selectedProject);
        this.currentImageIndex.set(0);
        this.slideDirection.set('next');
        this.lightboxOpen.set(false);
        this.setBodyScroll(true);
        this.startAutoPlay();
      }
    });
  }

  ngOnDestroy() {
    this.stopAutoPlay();
    this.setBodyScroll(true);
  }

  // تفعيل/تعطيل تمرير الصفحة (في المتصفح فقط)
  private setBodyScroll(enabled: boolean) {
    if (!this.isBrowser) return;
    this.document.body.style.overflow = enabled ? '' : 'hidden';
  }

  private startAutoPlay() {
    this.stopAutoPlay();

    // لا مؤقت على السيرفر (SSR)
    if (!this.isBrowser || this.screenshots().length <= 1) return;

    this.autoPlayTimer = setInterval(() => {
      this.move('next');
    }, this.AUTO_PLAY_DELAY);
  }

  private stopAutoPlay() {
    if (this.autoPlayTimer !== null) {
      clearInterval(this.autoPlayTimer);
      this.autoPlayTimer = null;
    }
  }

  private move(direction: 'next' | 'prev') {
    const total = this.screenshots().length;
    if (!total) return;

    this.slideDirection.set(direction);
    this.currentImageIndex.update((i) =>
      direction === 'next' ? (i + 1) % total : (i - 1 + total) % total,
    );
  }

  private restartAutoPlayIfAllowed() {
    if (!this.lightboxOpen()) {
      this.startAutoPlay();
    }
  }

  nextImage() {
    this.move('next');
    this.restartAutoPlayIfAllowed();
  }

  prevImage() {
    this.move('prev');
    this.restartAutoPlayIfAllowed();
  }

  goToImage(index: number) {
    if (index === this.currentImageIndex() || !this.screenshots().length) return;

    this.slideDirection.set(index > this.currentImageIndex() ? 'next' : 'prev');
    this.currentImageIndex.set(index);
    this.restartAutoPlayIfAllowed();
  }

  openLightbox(index: number) {
    if (!this.screenshots().length) return;
    this.currentImageIndex.set(index);
    this.lightboxOpen.set(true);
    this.setBodyScroll(false);
    this.stopAutoPlay();
  }

  closeLightbox() {
    this.lightboxOpen.set(false);
    this.setBodyScroll(true);
    this.startAutoPlay();
  }
}
