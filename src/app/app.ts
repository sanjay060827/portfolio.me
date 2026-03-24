import { AfterViewInit, Component, HostListener, OnDestroy, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit, AfterViewInit, OnDestroy {
  activeSection = signal('home');
  typingText = signal('');
  aboutCardsAnimated = signal(false);
  mobileMenuOpen = signal(false);
  pointerX = signal(0);
  pointerY = signal(0);
  pointerActive = signal(false);
  private fullText = 'Full-Stack Engineer | Mobile Apps | Cloud | Database | AI Tools';
  private typingIndex = 0;
  private aboutObserver?: IntersectionObserver;

  menuItems = [
    { id: 'home', label: 'Home', icon: 'fa-home' },
    { id: 'about', label: 'About', icon: 'fa-user' },
    { id: 'portfolio', label: 'Projects', icon: 'fa-briefcase' },
    { id: 'skills', label: 'Skills', icon: 'fa-chart-simple' },
    { id: 'services', label: 'Services', icon: 'fa-gears' },
    { id: 'contact', label: 'Contact', icon: 'fa-envelope' }
  ];

  skillCategories = [
    {
      icon: 'fa-code',
      title: 'Frontend',
      description: 'I build clean, responsive interfaces using modern frontend technologies with a strong focus on usability, performance, and maintainable component structure.',
      items: [
        { label: 'Angular', image: 'https://skillicons.dev/icons?i=angular' },
        { label: 'HTML', image: 'https://skillicons.dev/icons?i=html' },
        { label: 'CSS', image: 'https://skillicons.dev/icons?i=css' },
        { label: 'JavaScript', image: 'https://skillicons.dev/icons?i=javascript' },
        { label: 'TypeScript', image: 'https://skillicons.dev/icons?i=typescript' },
        { label: 'Bootstrap', image: 'https://skillicons.dev/icons?i=bootstrap' }
      ]
    },
    {
      icon: 'fa-server',
      title: 'Backend',
      description: 'I develop backend features and APIs that support scalable applications, handling business logic, integration, and reliable data flow between systems.',
      items: [
        { label: 'Java', image: 'https://skillicons.dev/icons?i=java' },
        { label: 'Node.js', image: 'https://skillicons.dev/icons?i=nodejs' },
        { label: 'Spring Boot', image: 'https://skillicons.dev/icons?i=spring' },
        { label: 'REST API', image: 'https://placehold.co/64x64/e2e8f0/142033?text=API' },
        { label: 'API Integration', image: 'https://placehold.co/64x64/e2e8f0/142033?text=INT' }
      ]
    },
    {
      icon: 'fa-mobile-screen-button',
      title: 'Mobile',
      description: 'I create mobile-friendly experiences and cross-platform solutions that adapt smoothly across devices while keeping the interface fast and practical.',
      items: [
        { label: 'Android', image: 'https://skillicons.dev/icons?i=androidstudio' },
        { label: 'Flutter', image: 'https://skillicons.dev/icons?i=flutter' },
        { label: 'Responsive Design', image: 'https://placehold.co/64x64/e2e8f0/142033?text=RWD' },
        { label: 'PWA', image: 'https://placehold.co/64x64/e2e8f0/142033?text=PWA' }
      ]
    },
    {
      icon: 'fa-cloud',
      title: 'Cloud',
      description: 'I connect applications with cloud and data services to support storage, deployment, sync, and scalable backend infrastructure.',
      items: [
        { label: 'Cloud Basics', image: 'https://placehold.co/64x64/e2e8f0/142033?text=CLD' },
        { label: 'Firebase', image: 'https://skillicons.dev/icons?i=firebase' },
        { label: 'MySQL', image: 'https://skillicons.dev/icons?i=mysql' },
        { label: 'MongoDB', image: 'https://skillicons.dev/icons?i=mongodb' },
        { label: 'Deployment', image: 'https://placehold.co/64x64/e2e8f0/142033?text=DEP' },
        { label: 'Database Design', image: 'https://placehold.co/64x64/e2e8f0/142033?text=DB' }
      ]
    },
    {
      icon: 'fa-robot',
      title: 'AI Tools',
      description: 'I use AI-powered and modern productivity tools to speed up design, coding, debugging, testing, and daily development workflows.',
      items: [
        { label: 'AI Tools', image: 'https://placehold.co/64x64/e2e8f0/142033?text=AI' },
        { label: 'Git', image: 'https://skillicons.dev/icons?i=git' },
        { label: 'GitHub', image: 'https://skillicons.dev/icons?i=github' },
        { label: 'Postman', image: 'https://skillicons.dev/icons?i=postman' },
        { label: 'VS Code', image: 'https://skillicons.dev/icons?i=vscode' },
        { label: 'Figma', image: 'https://skillicons.dev/icons?i=figma' }
      ]
    }
  ];

  services = [
    {
      title: 'Web Development',
      icon: 'fa-code',
      desc: 'Building dynamic and scalable web applications with modern frameworks.',
      image: 'https://placehold.co/900x620/0f172a/e2e8f0/png?text=Web+Apps',
      tag: 'Development'
    },
    {
      title: 'UI/UX Design',
      icon: 'fa-bezier-curve',
      desc: 'Designing intuitive and aesthetically pleasing user interfaces.',
      image: 'https://placehold.co/900x620/312e81/e9d5ff/png?text=UI%2FUX',
      tag: 'Design'
    },
    {
      title: 'Mobile Solutions',
      icon: 'fa-mobile-screen',
      desc: 'Developing cross-platform mobile applications for all devices.',
      image: 'https://placehold.co/900x620/1d4ed8/dbeafe/png?text=Mobile',
      tag: 'Apps'
    },
    {
      title: 'Cloud Integration',
      icon: 'fa-cloud',
      desc: 'Implementing cloud-based services and architecture for high availability.',
      image: 'https://placehold.co/900x620/0f766e/ccfbf1/png?text=Cloud',
      tag: 'Infrastructure'
    },
    {
      title: 'SEO Optimization',
      icon: 'fa-magnifying-glass-chart',
      desc: 'Improving website visibility and performance for search engines.',
      image: 'https://placehold.co/900x620/7c2d12/fed7aa/png?text=SEO',
      tag: 'Growth'
    },
    {
      title: 'Digital Marketing',
      icon: 'fa-bullhorn',
      desc: 'Strategizing and executing digital campaigns for brand awareness.',
      image: 'https://placehold.co/900x620/831843/fbcfe8/png?text=Marketing',
      tag: 'Brand'
    }
  ];

  portfolioItems = [
    {
      title: 'GiveAway App',
      description: 'A team-based application to donate and receive unused items. Users can upload products, request items, and manage donations.',
      tech: 'Angular, Firebase, MySQL, REST API',
      image: 'https://placehold.co/600x380/162033/f8fafc?text=GiveAway+App',
      buttonLabel: 'View Project'
    },
    {
      title: 'CampusOne - College Canteen App',
      description: 'An application for college canteen ordering system. Students can view menu, place orders, and track status.',
      tech: 'Angular, Java, MySQL, API',
      image: 'https://placehold.co/600x380/1c2940/f8fafc?text=CampusOne',
      buttonLabel: 'View Project'
    },
    {
      title: 'ZYNK - AI Dress Selection App',
      description: 'An AI-based fashion recommendation app that suggests dress styles based on user input.',
      tech: 'AI Tools, Python, API, UI Design',
      image: 'https://placehold.co/600x380/22314d/f8fafc?text=ZYNK',
      buttonLabel: 'View Project'
    }
  ];

  ngOnInit() {
    this.startTypingEffect();
  }

  ngAfterViewInit() {
    this.setupAboutCardsAnimation();
  }

  ngOnDestroy() {
    this.aboutObserver?.disconnect();
  }

  private startTypingEffect() {
    let isDeleting = false;
    const type = () => {
      const current = this.typingText();
      const shouldDelete = isDeleting;
      
      if (!shouldDelete && current.length < this.fullText.length) {
        this.typingText.set(this.fullText.substring(0, current.length + 1));
      } else if (shouldDelete && current.length > 0) {
        this.typingText.set(this.fullText.substring(0, current.length - 1));
      } else {
        isDeleting = !isDeleting;
        setTimeout(type, isDeleting ? 1200 : 300);
        return;
      }
      
      setTimeout(type, isDeleting ? 35 : 65);
    };
    type();
  }

  private setupAboutCardsAnimation() {
    const aboutSection = document.getElementById('about');

    if (!aboutSection || typeof IntersectionObserver === 'undefined') {
      this.aboutCardsAnimated.set(true);
      return;
    }

    this.aboutObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          this.aboutCardsAnimated.set(true);
          this.aboutObserver?.disconnect();
        }
      },
      {
        threshold: 0.35
      }
    );

    this.aboutObserver.observe(aboutSection);
  }

  scrollToSection(sectionId: string) {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      this.activeSection.set(sectionId);
      this.mobileMenuOpen.set(false);
    }
  }

  toggleMobileMenu() {
    this.mobileMenuOpen.update(isOpen => !isOpen);
  }

  closeMobileMenu() {
    this.mobileMenuOpen.set(false);
  }

  handlePointerMove(event: MouseEvent) {
    const currentTarget = event.currentTarget as HTMLElement | null;

    if (!currentTarget) {
      return;
    }

    const rect = currentTarget.getBoundingClientRect();
    this.pointerX.set(event.clientX - rect.left);
    this.pointerY.set(event.clientY - rect.top);
    this.pointerActive.set(true);
  }

  handlePointerLeave() {
    this.pointerActive.set(false);
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    const sections = this.menuItems.map(m => m.id);
    const scrollPos = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop;
    
    for (const id of sections) {
      const el = document.getElementById(id);
      if (el && el.offsetTop <= scrollPos + 100) {
        this.activeSection.set(id);
      }
    }
  }

  @HostListener('window:resize', [])
  onWindowResize() {
    if (window.innerWidth > 768 && this.mobileMenuOpen()) {
      this.mobileMenuOpen.set(false);
    }
  }
}
