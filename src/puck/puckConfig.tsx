import type { Config, Data, Slot } from '@puckeditor/core';
import {
  Shirt360Block,
  type Shirt360BlockProps,
} from '../components/blocks/Shirt360Block';
import {
  HeroMoveDetailBlock,
  type HeroMoveDetailBlockProps,
} from '../components/blocks/HeroMoveDetailBlock';
import {
  SpiritsBlock,
  type SpiritsBlockProps,
} from '../components/blocks/SpiritsBlock';
import {
  ProductLineBlock,
  type ProductLineBlockProps,
} from '../components/blocks/ProductLineBlock';
import {
  FooterBlock,
  type FooterBlockProps,
  FounderNoteBlock,
  type FounderNoteBlockProps,
  NavbarShell,
  type NavLinkItem,
  RunnerVideoBlock,
  type RunnerVideoBlockProps,
} from '../components/blocks/RunnerFounderFooterBlocks';
import {
  ButtonCtaElement,
  type ButtonCtaElementProps,
  FeatureGridElement,
  type FeatureGridElementProps,
  FlexibleSectionView,
  HeadingTextElement,
  type HeadingTextElementProps,
  ImageCardElement,
  type ImageCardElementProps,
} from '../components/blocks/EssentialElements';

export interface FlexibleSectionProps {
  layout: '1-col' | '2-col';
  theme: 'light' | 'dark';
  verticalPadding: 'sm' | 'md' | 'lg';
  columnOne: Slot;
  columnTwo: Slot;
}

export type VintzBlocks = {
  HeadingTextElement: HeadingTextElementProps;
  ButtonCtaElement: Omit<ButtonCtaElementProps, 'isEditing'>;
  ImageCardElement: ImageCardElementProps;
  Shirt360Element: Omit<Shirt360BlockProps, 'isEditing'>;
  FeatureGridElement: FeatureGridElementProps;
  FlexibleSection: FlexibleSectionProps;
  HeroMoveDetail: Omit<HeroMoveDetailBlockProps, 'isEditing'>;
  SpiritsSection: Omit<SpiritsBlockProps, 'isEditing'>;
  ProductLineSection: Omit<ProductLineBlockProps, 'isEditing'>;
  RunnerVideoSection: Omit<RunnerVideoBlockProps, 'isEditing'>;
  FounderNoteSection: Omit<FounderNoteBlockProps, 'isEditing'>;
  FooterSection: FooterBlockProps;
};

export type VintzRootProps = {
  title?: string;
  brandName: string;
  logoSrc: string;
  showCta: boolean;
  ctaLabel: string;
  showNavbar: boolean;
  navLinks: NavLinkItem[];
};

const SHOW_HIDE_OPTIONS = [
  { label: 'Show', value: true },
  { label: 'Remove / Hide', value: false },
];

const SEQUENCE_OPTIONS = [
  { label: 'Classic Tee (/sequence)', value: '/sequence' },
  { label: 'Sleeveless Muscle Tee (/sequence-d2)', value: '/sequence-d2' },
  { label: 'Running Culture Tee (/sequence-d3)', value: '/sequence-d3' },
];

const ESSENTIAL_ELEMENT_NAMES = [
  'HeadingTextElement',
  'ButtonCtaElement',
  'ImageCardElement',
  'Shirt360Element',
  'FeatureGridElement',
];

export const puckConfig: Config<VintzBlocks, VintzRootProps> = {
  categories: {
    essentials: {
      title: 'Essential Elements (+ / -)',
      components: [
        'HeadingTextElement',
        'ButtonCtaElement',
        'ImageCardElement',
        'Shirt360Element',
        'FeatureGridElement',
        'FlexibleSection',
      ],
    },
    catalogSections: {
      title: 'Catalog Sections',
      components: [
        'HeroMoveDetail',
        'SpiritsSection',
        'ProductLineSection',
        'RunnerVideoSection',
        'FounderNoteSection',
        'FooterSection',
      ],
    },
  },

  root: {
    fields: {
      title: { type: 'text', label: 'Page Title' },
      showNavbar: {
        type: 'radio',
        label: 'Top Navbar',
        options: SHOW_HIDE_OPTIONS,
      },
      brandName: { type: 'text', label: 'Brand Wordmark' },
      logoSrc: { type: 'text', label: 'Navbar Logo Path / URL' },
      showCta: {
        type: 'radio',
        label: 'Navbar CTA Button',
        options: SHOW_HIDE_OPTIONS,
      },
      ctaLabel: { type: 'text', label: 'Navbar CTA Label' },
      navLinks: {
        type: 'array',
        label: 'Navbar Menu Items (+ / -)',
        getItemSummary: (item) => item.label || 'Menu Item',
        defaultItemProps: {
          label: 'New Link',
          href: '#home',
        },
        arrayFields: {
          label: { type: 'text', label: 'Label' },
          href: { type: 'text', label: 'Anchor / URL' },
        },
      },
    },
    defaultProps: {
      title: 'VINTZ — SportWear Built For People To Move',
      brandName: 'VINTZ',
      logoSrc: '/assets/black-logo.png',
      showCta: true,
      ctaLabel: 'Marketplace',
      showNavbar: true,
      navLinks: [
        { label: 'Home', href: '#home' },
        { label: 'Variant', href: '#variant' },
        { label: 'Spec', href: '#spec' },
      ],
    },
    render: ({
      children,
      brandName,
      logoSrc,
      showCta,
      ctaLabel,
      showNavbar,
      navLinks,
      puck,
    }) => (
      <div className="vintz-page">
        <NavbarShell
          brandName={brandName}
          logoSrc={logoSrc}
          showCta={showCta ?? true}
          ctaLabel={ctaLabel}
          showNavbar={showNavbar}
          navLinks={navLinks ?? []}
          isEditing={puck.isEditing}
        />
        <main>{children}</main>
      </div>
    ),
  },

  components: {
    /* ===========================
       ESSENTIAL ATOMIC ELEMENTS
    =========================== */
    HeadingTextElement: {
      label: 'Heading & Text',
      fields: {
        kicker: { type: 'text', label: 'Kicker / Small Tag (Optional)' },
        heading: {
          type: 'text',
          label: 'Heading',
          contentEditable: true,
        },
        body: {
          type: 'textarea',
          label: 'Paragraph Text',
          contentEditable: true,
        },
        level: {
          type: 'radio',
          label: 'Heading Level',
          options: [
            { label: 'H1', value: 'h1' },
            { label: 'H2', value: 'h2' },
            { label: 'H3', value: 'h3' },
          ],
        },
        align: {
          type: 'radio',
          label: 'Text Alignment',
          options: [
            { label: 'Left', value: 'left' },
            { label: 'Center', value: 'center' },
            { label: 'Right', value: 'right' },
          ],
        },
        theme: {
          type: 'select',
          label: 'Background Theme',
          options: [
            { label: 'Transparent (Inherit)', value: 'transparent' },
            { label: 'Light Surface', value: 'light' },
            { label: 'Dark Surface', value: 'dark' },
          ],
        },
      },
      defaultProps: {
        kicker: 'VINTZ SPORTWEAR',
        heading: 'Built For Relentless Movement',
        body: 'Engineered with breathable heavyweight knit and clean athletic structure for training sessions and everyday street motion.',
        level: 'h2',
        align: 'center',
        theme: 'transparent',
      },
      render: (props) => <HeadingTextElement {...props} />,
    },

    ButtonCtaElement: {
      label: 'CTA Button',
      fields: {
        label: { type: 'text', label: 'Button Text', contentEditable: true },
        actionType: {
          type: 'radio',
          label: 'Click Action',
          options: [
            { label: 'Open Marketplace Modal', value: 'marketplace' },
            { label: 'Navigate to Link / Anchor', value: 'link' },
          ],
        },
        href: { type: 'text', label: 'Link URL / Anchor (if Link)' },
        productName: {
          type: 'text',
          label: 'Product Name (if Marketplace)',
        },
        productPrice: {
          type: 'text',
          label: 'Product Price (if Marketplace)',
        },
        variant: {
          type: 'radio',
          label: 'Button Style',
          options: [
            { label: 'Yellow Primary', value: 'primary' },
            { label: 'Solid Dark', value: 'dark' },
            { label: 'Outline', value: 'outline' },
          ],
        },
        align: {
          type: 'radio',
          label: 'Alignment',
          options: [
            { label: 'Left', value: 'left' },
            { label: 'Center', value: 'center' },
            { label: 'Right', value: 'right' },
          ],
        },
      },
      defaultProps: {
        label: 'Shop VINTZ Collection →',
        actionType: 'marketplace',
        href: '#variant',
        productName: 'Casual T-Shirt',
        productPrice: 'Rp. 800.000,00',
        variant: 'primary',
        align: 'center',
      },
      render: ({ puck, ...props }) => (
        <ButtonCtaElement {...props} isEditing={puck.isEditing} />
      ),
    },

    ImageCardElement: {
      label: 'Image / Media',
      fields: {
        src: {
          type: 'select',
          label: 'Preset / Asset Image',
          options: [
            { label: 'Athlete Spirit 1', value: '/assets/spirit-1.png' },
            { label: 'Athlete Spirit 2', value: '/assets/spirit-2.png' },
            { label: 'Athlete Spirit 3', value: '/assets/spirit-3.png' },
            { label: 'Athlete Spirit 5', value: '/assets/spirit-5.png' },
            { label: 'Comfort Fabric Close-up', value: '/assets/comfort-fabric.png' },
            { label: 'Movement Action 50', value: '/assets/move-50.png' },
            { label: 'Gym Runner Poster', value: '/assets/gym-runner.png' },
            { label: 'Founder Sketch', value: '/assets/founder-sketch.png' },
          ],
        },
        alt: { type: 'text', label: 'Alt Text' },
        caption: { type: 'text', label: 'Caption (Optional)' },
        maxWidth: {
          type: 'radio',
          label: 'Width',
          options: [
            { label: 'Small', value: 'sm' },
            { label: 'Medium', value: 'md' },
            { label: 'Large', value: 'lg' },
            { label: 'Full', value: 'full' },
          ],
        },
        aspectRatio: {
          type: 'select',
          label: 'Aspect Ratio',
          options: [
            { label: 'Auto (Original)', value: 'auto' },
            { label: '16:9 Landscape', value: '16/9' },
            { label: '4:5 Portrait', value: '4/5' },
            { label: '1:1 Square', value: '1/1' },
          ],
        },
        rounded: {
          type: 'radio',
          label: 'Rounded Corners',
          options: [
            { label: 'Yes', value: true },
            { label: 'Sharp', value: false },
          ],
        },
      },
      defaultProps: {
        src: '/assets/spirit-1.png',
        alt: 'VINTZ SportWear Athlete',
        caption: '',
        maxWidth: 'md',
        aspectRatio: '4/5',
        rounded: true,
      },
      render: (props) => <ImageCardElement {...props} />,
    },

    Shirt360Element: {
      label: '3D / 360° Shirt',
      fields: {
        sequenceBasePath: {
          type: 'select',
          label: '3D Shirt Model Variant',
          options: SEQUENCE_OPTIONS,
        },
        defaultView: {
          type: 'radio',
          label: 'Initial Side',
          options: [
            { label: 'Front', value: 'front' },
            { label: 'Back', value: 'back' },
          ],
        },
        size: {
          type: 'radio',
          label: 'Stage Height',
          options: [
            { label: 'Small', value: 'sm' },
            { label: 'Medium', value: 'md' },
            { label: 'Large', value: 'lg' },
          ],
        },
        theme: {
          type: 'radio',
          label: 'Background Theme',
          options: [
            { label: 'Light', value: 'light' },
            { label: 'Dark', value: 'dark' },
          ],
        },
        title: {
          type: 'text',
          label: 'Heading (Leave blank to hide)',
          contentEditable: true,
        },
        subtitle: {
          type: 'textarea',
          label: 'Subtitle (Leave blank to hide)',
          contentEditable: true,
        },
        dragHint: { type: 'text', label: 'Drag Hint Caption' },
        interactive: {
          type: 'radio',
          label: 'Interactive 360° Drag',
          options: SHOW_HIDE_OPTIONS,
        },
        showFlipButton: {
          type: 'radio',
          label: 'Flip Front/Back Button',
          options: SHOW_HIDE_OPTIONS,
        },
        showBuyButton: {
          type: 'radio',
          label: 'Marketplace Buy Button',
          options: SHOW_HIDE_OPTIONS,
        },
        buyLabel: { type: 'text', label: 'Buy Button Label' },
        price: { type: 'text', label: 'Price Display' },
      },
      defaultProps: {
        title: '360° Studio Inspection',
        subtitle:
          'Drag horizontally to rotate the garment across 36 studio angles.',
        sequenceBasePath: '/sequence',
        defaultView: 'front',
        size: 'md',
        theme: 'light',
        interactive: true,
        showFlipButton: true,
        dragHint: 'Drag 360° to Inspect',
        showBuyButton: true,
        buyLabel: 'Buy Now',
        price: 'Rp. 800.000,00',
      },
      render: ({ puck, ...props }) => (
        <Shirt360Block {...props} isEditing={puck.isEditing} />
      ),
    },

    FeatureGridElement: {
      label: 'Feature Cards (+ / -)',
      fields: {
        heading: {
          type: 'text',
          label: 'Section Heading (Optional)',
          contentEditable: true,
        },
        theme: {
          type: 'radio',
          label: 'Theme',
          options: [
            { label: 'Light', value: 'light' },
            { label: 'Dark', value: 'dark' },
          ],
        },
        columns: {
          type: 'radio',
          label: 'Columns',
          options: [
            { label: '2 Columns', value: '2' },
            { label: '3 Columns', value: '3' },
          ],
        },
        items: {
          type: 'array',
          label: 'Feature Cards (+ Add / Trash Remove)',
          getItemSummary: (item) => item.title || 'Card',
          defaultItemProps: {
            badge: 'SPEC',
            title: 'New Athletic Feature',
            description:
              'Breathable combed cotton engineered to hold structure through every rep.',
          },
          arrayFields: {
            badge: { type: 'text', label: 'Badge / Number' },
            title: { type: 'text', label: 'Card Title' },
            description: { type: 'textarea', label: 'Card Description' },
          },
        },
      },
      defaultProps: {
        heading: 'Engineered Performance',
        theme: 'dark',
        columns: '3',
        items: [
          {
            badge: '01 · KNIT',
            title: '240 GSM Heavyweight',
            description:
              'Structured athletic drape with breathable airflow for high-output sessions.',
          },
          {
            badge: '02 · PRINT',
            title: 'High-Density Emblem',
            description:
              'Matte screen-bonded graphics tested to stay sharp wash after wash.',
          },
          {
            badge: '03 · CUT',
            title: 'Zero-Restriction Fit',
            description:
              'Tailored shoulder and chest room built for lifting, running, and street wear.',
          },
        ],
      },
      render: (props) => <FeatureGridElement {...props} />,
    },

    FlexibleSection: {
      label: 'Custom Section (Drop Elements)',
      fields: {
        layout: {
          type: 'radio',
          label: 'Column Layout',
          options: [
            { label: '1 Column', value: '1-col' },
            { label: '2 Columns', value: '2-col' },
          ],
        },
        theme: {
          type: 'radio',
          label: 'Background Theme',
          options: [
            { label: 'Light', value: 'light' },
            { label: 'Dark', value: 'dark' },
          ],
        },
        verticalPadding: {
          type: 'radio',
          label: 'Vertical Spacing',
          options: [
            { label: 'Compact', value: 'sm' },
            { label: 'Medium', value: 'md' },
            { label: 'Spacious', value: 'lg' },
          ],
        },
        columnOne: {
          type: 'slot',
          label: 'Column 1 Elements',
          allow: ESSENTIAL_ELEMENT_NAMES,
        },
        columnTwo: {
          type: 'slot',
          label: 'Column 2 Elements',
          allow: ESSENTIAL_ELEMENT_NAMES,
        },
      },
      defaultProps: {
        layout: '2-col',
        theme: 'light',
        verticalPadding: 'md',
        columnOne: [],
        columnTwo: [],
      },
      render: ({
        layout,
        theme,
        verticalPadding,
        columnOne: ColumnOne,
        columnTwo: ColumnTwo,
      }) => (
        <FlexibleSectionView
          layout={layout}
          theme={theme}
          verticalPadding={verticalPadding}
          columnOneNode={<ColumnOne />}
          columnTwoNode={layout === '2-col' ? <ColumnTwo /> : undefined}
        />
      ),
    },

    /* ===========================
       CATALOG SECTIONS
    =========================== */
    HeroMoveDetail: {
      label: 'Hero + Movement + Spec (3D Track)',
      fields: {
        topWordmark: { type: 'text', label: 'Hero Top Wordmark' },
        bottomWordmark: { type: 'text', label: 'Hero Bottom Wordmark' },
        showMarquee: {
          type: 'radio',
          label: 'Diagonal Marquee Tape',
          options: SHOW_HIDE_OPTIONS,
        },
        tapeText: { type: 'text', label: 'Marquee Text' },
        showViewBadge: {
          type: 'radio',
          label: 'Front/Back View Badge',
          options: SHOW_HIDE_OPTIONS,
        },
        showScrollPrompt: {
          type: 'radio',
          label: 'Scroll Down Indicator',
          options: SHOW_HIDE_OPTIONS,
        },
        scrollLabel: { type: 'text', label: 'Scroll Prompt Label' },
        heroModels: {
          type: 'array',
          label: 'Hero 3D Shirt Models (+ / -)',
          getItemSummary: (item) => item.name || 'Model',
          defaultItemProps: {
            name: 'VINTZ Tee',
            path: '/sequence',
          },
          arrayFields: {
            name: { type: 'text', label: 'Model Display Name' },
            path: {
              type: 'select',
              label: '3D Sequence Folder',
              options: SEQUENCE_OPTIONS,
            },
          },
        },
        showMovementSection: {
          type: 'radio',
          label: 'Movement Section (Page 2)',
          options: SHOW_HIDE_OPTIONS,
        },
        moveHeadline: {
          type: 'text',
          label: 'Movement Headline',
          contentEditable: true,
        },
        moveRowTop: {
          type: 'array',
          label: 'Movement Top Strip Photos (+ / -)',
          getItemSummary: (item) => item.src || 'Photo',
          defaultItemProps: { src: '/assets/move-50.png' },
          arrayFields: {
            src: { type: 'text', label: 'Image Path / URL' },
          },
        },
        moveRowBottom: {
          type: 'array',
          label: 'Movement Bottom Strip Photos (+ / -)',
          getItemSummary: (item) => item.src || 'Photo',
          defaultItemProps: { src: '/assets/move-52.png' },
          arrayFields: {
            src: { type: 'text', label: 'Image Path / URL' },
          },
        },
        showSpecSection: {
          type: 'radio',
          label: 'Spec / Detail Section (Page 3)',
          options: SHOW_HIDE_OPTIONS,
        },
        detailHeading: {
          type: 'text',
          label: 'Spec Section Heading',
          contentEditable: true,
        },
        fabricPreviewImage: { type: 'text', label: 'Fabric Close-up Image' },
        detailHotspots: {
          type: 'array',
          label: 'Spec Hotspots (+ / -, max 3)',
          max: 3,
          getItemSummary: (item) => item.title || 'Hotspot',
          defaultItemProps: {
            label: 'NEW SPEC',
            title: 'Engineered Detail',
            text: 'Built for relentless comfort and athletic durability.',
          },
          arrayFields: {
            label: { type: 'text', label: 'Short Label' },
            title: { type: 'text', label: 'Slide Title' },
            text: { type: 'textarea', label: 'Description' },
          },
        },
        agilityCards: {
          type: 'array',
          label: 'Agility Collage Photos (+ / -)',
          getItemSummary: (item) => item.src || 'Photo',
          defaultItemProps: { src: '/assets/spirit-1.png' },
          arrayFields: {
            src: { type: 'text', label: 'Image Path / URL' },
          },
        },
      },
      defaultProps: {
        topWordmark: 'VINTZ',
        bottomWordmark: 'VINTZ',
        showMarquee: true,
        tapeText:
          'Vintz SportWear Vintz SportWear Vintz SportWear Vintz SportWear',
        showViewBadge: true,
        showScrollPrompt: true,
        scrollLabel: 'Scroll Down',
        heroModels: [
          { name: 'Classic Tee', path: '/sequence' },
          { name: 'Muscle Tee', path: '/sequence-d2' },
          { name: 'Running Culture', path: '/sequence-d3' },
        ],
        showMovementSection: true,
        moveHeadline: 'Build For People To Move',
        moveRowTop: [
          { src: '/assets/move-53.png' },
          { src: '/assets/move-50.png' },
          { src: '/assets/move-55.png' },
          { src: '/assets/move-57.png' },
        ],
        moveRowBottom: [
          { src: '/assets/move-52.png' },
          { src: '/assets/move-51.png' },
          { src: '/assets/move-54.png' },
          { src: '/assets/move-55.png' },
        ],
        showSpecSection: true,
        detailHeading: 'VINTZ SPORTWEAR',
        fabricPreviewImage: '/assets/comfort-fabric.png',
        detailHotspots: [
          {
            label: 'VINTZ MOTO',
            title: 'VINTZ MOTO',
            text: 'Built for relentless movement — every seam, cut, and silhouette is engineered to keep you locked in from the first warm-up rep to the final sprint.',
          },
          {
            label: 'BEST FABRIC',
            title: 'Best Fabric For Sportwear',
            text: '240 GSM combed athletic cotton knit engineered for superior breathability, structured drape, and zero-friction comfort through every intense session.',
          },
          {
            label: 'STRENGTH & AGILITY',
            title: 'Perfect For Strength and Agility',
            text: '',
          },
        ],
        agilityCards: [
          { src: '/assets/spirit-6.png' },
          { src: '/assets/spirit-1.png' },
          { src: '/assets/spirit-5.png' },
        ],
      },
      render: ({ puck, ...props }) => (
        <HeroMoveDetailBlock {...props} isEditing={puck.isEditing} />
      ),
    },

    SpiritsSection: {
      label: 'Ours Spirits / Brand Pillars',
      fields: {
        logoTitle: {
          type: 'text',
          label: 'Center Emblem Title',
          contentEditable: true,
        },
        showVerticalTitle: {
          type: 'radio',
          label: 'Vertical Side Title',
          options: SHOW_HIDE_OPTIONS,
        },
        verticalTitle: { type: 'text', label: 'Vertical Title Text' },
        backgroundImage: { type: 'text', label: 'Background Fabric Image' },
        pillars: {
          type: 'array',
          label: 'Spirit Pillars (+ / -, max 3)',
          max: 3,
          getItemSummary: (item) => item.tag || 'Pillar',
          defaultItemProps: {
            tag: '04 · Relentless Drive',
            text: 'Crafted for athletes who show up consistently every single day.',
          },
          arrayFields: {
            tag: { type: 'text', label: 'Tag' },
            text: { type: 'textarea', label: 'Description' },
          },
        },
        showGallery: {
          type: 'radio',
          label: 'Community Photo Gallery',
          options: SHOW_HIDE_OPTIONS,
        },
        leftGallery: {
          type: 'array',
          label: 'Left Gallery Photos (+ / -)',
          getItemSummary: (item) => item.src || 'Photo',
          defaultItemProps: { src: '/assets/spirit-5.png' },
          arrayFields: {
            src: { type: 'text', label: 'Image Path / URL' },
          },
        },
        rightGallery: {
          type: 'array',
          label: 'Right Gallery Photos (+ / -)',
          getItemSummary: (item) => item.src || 'Photo',
          defaultItemProps: { src: '/assets/spirit-4.png' },
          arrayFields: {
            src: { type: 'text', label: 'Image Path / URL' },
          },
        },
      },
      defaultProps: {
        logoTitle: 'Vintz Logo',
        showVerticalTitle: true,
        verticalTitle: 'Ours Spirits',
        backgroundImage: '/assets/fabric-logo-bg.png',
        pillars: [
          {
            tag: '01 · Forward Momentum',
            text: 'Every diagonal slash in the VINTZ emblem captures kinetic drive — engineered for athletes and movers who never settle for standing still.',
          },
          {
            tag: '02 · Precision Craft',
            text: 'High-density matte emblem print bonded onto breathable heavyweight knit, tested to hold its crisp edge through every rep, wash, and mile.',
          },
          {
            tag: '03 · Collective Spirit',
            text: 'Built alongside a community of runners, lifters, and everyday creators who turn discipline into daily identity.',
          },
        ],
        showGallery: true,
        leftGallery: [
          { src: '/assets/spirit-5.png' },
          { src: '/assets/spirit-1.png' },
          { src: '/assets/spirit-2.png' },
        ],
        rightGallery: [
          { src: '/assets/spirit-4.png' },
          { src: '/assets/spirit-3.png' },
          { src: '/assets/spirit-6.png' },
          { src: '/assets/spirit-7.png' },
        ],
      },
      render: ({ puck, ...props }) => (
        <SpiritsBlock {...props} isEditing={puck.isEditing} />
      ),
    },

    ProductLineSection: {
      label: 'Product Line Showcase (3D)',
      fields: {
        kicker: { type: 'text', label: 'Section Kicker' },
        showFeatures: {
          type: 'radio',
          label: 'Front/Back Feature Cards',
          options: SHOW_HIDE_OPTIONS,
        },
        showPrice: {
          type: 'radio',
          label: 'Price Row',
          options: SHOW_HIDE_OPTIONS,
        },
        showBuyButton: {
          type: 'radio',
          label: 'Buy Now Button',
          options: SHOW_HIDE_OPTIONS,
        },
        buyLabelDesktop: { type: 'text', label: 'Buy Button Label (Desktop)' },
        buyLabelMobile: { type: 'text', label: 'Buy Button Label (Mobile)' },
        products: {
          type: 'array',
          label: 'Products (+ Add / Trash Remove)',
          getItemSummary: (item) => item.name || 'Product',
          defaultItemProps: {
            tabLabel: 'New Edition',
            name: 'VINTZ Limited Tee',
            path: '/sequence',
            price: 'Rp. 790.000,00',
            description:
              'Heavyweight breathable cotton knit built for high-intensity training and everyday wear.',
            frontTitle: 'Front Emblem',
            frontSubtitle: '240 GSM Knit',
            frontDescription:
              'Crisp raised VINTZ chest mark on matte jet-black cotton.',
            backTitle: 'Back Graphic',
            backSubtitle: 'Active Cut',
            backDescription:
              'Signature JUST MOVE back print engineered for durability.',
          },
          arrayFields: {
            tabLabel: { type: 'text', label: 'Tab Label' },
            name: { type: 'text', label: 'Product Name' },
            path: {
              type: 'select',
              label: '3D Sequence Variant',
              options: SEQUENCE_OPTIONS,
            },
            price: { type: 'text', label: 'Price' },
            description: { type: 'textarea', label: 'Product Description' },
            frontTitle: { type: 'text', label: 'Front Highlight Title' },
            frontSubtitle: { type: 'text', label: 'Front Highlight Subtitle' },
            frontDescription: {
              type: 'textarea',
              label: 'Front Highlight Copy',
            },
            backTitle: { type: 'text', label: 'Back Highlight Title' },
            backSubtitle: { type: 'text', label: 'Back Highlight Subtitle' },
            backDescription: {
              type: 'textarea',
              label: 'Back Highlight Copy',
            },
          },
        },
      },
      defaultProps: {
        kicker: 'Product Line',
        showFeatures: true,
        showPrice: true,
        showBuyButton: true,
        buyLabelDesktop: 'Buy Now',
        buyLabelMobile: 'Check Our Marketplace Now →',
        products: [
          {
            tabLabel: 'Running T-Shirt',
            name: 'Running T-Shirt',
            path: '/sequence-d3',
            price: 'Rp. 850.000,00',
            description:
              'Engineered for high-mileage road sessions and tempo runs. Lightweight breathable knit with bold Running Culture back statement and clean VINTZ chest wordmark.',
            frontTitle: 'VINTZ Wordmark',
            frontSubtitle: '210 GSM Knit',
            frontDescription:
              'Crisp wide-spaced white VINTZ lettering across the chest on breathable matte jet-black cotton built to keep pace.',
            backTitle: 'Running Culture',
            backSubtitle: 'Back Print',
            backDescription:
              'Bold collegiate RUNNING CULTURE and JUST MOVE · Gerak Dulu back graphic crafted for dedicated street runners.',
          },
          {
            tabLabel: 'Sleeveless',
            name: 'Sleeveless Muscle Tee',
            path: '/sequence-d2',
            price: 'Rp. 750.000,00',
            description:
              'Unrestricted shoulder mobility for heavy lifting, calisthenics, and intense gym blocks. Tailored deep-cut armholes with heavyweight matte black drape.',
            frontTitle: 'VINTZ Emblem',
            frontSubtitle: 'Open Armhole',
            frontDescription:
              'Sculpted sleeveless silhouette with raised white VINTZ chest mark for full overhead and lateral range of motion.',
            backTitle: 'Just Move',
            backSubtitle: 'Heavy Print',
            backDescription:
              'Oversized JUST MOVE and Start Now Not Tomorrow back print designed to stand out through every set.',
          },
          {
            tabLabel: 'Casual T-Shirt',
            name: 'Casual T-Shirt',
            path: '/sequence',
            price: 'Rp. 800.000,00',
            description:
              'Our signature everyday athletic tee crafted for training sessions and city movement alike. Clean boxy silhouette, bold chest mark, zero compromise.',
            frontTitle: 'Front Mark',
            frontSubtitle: '240 GSM Knit',
            frontDescription:
              'Signature raised white VINTZ chest emblem on deep matte jet-black cotton for clean athletic presence anywhere.',
            backTitle: 'Relaxed Fit',
            backSubtitle: 'Active Cut',
            backDescription:
              'Tailored breathable silhouette with JUST MOVE back statement that transitions effortlessly from gym floor to street.',
          },
        ],
      },
      render: ({ puck, ...props }) => (
        <ProductLineBlock {...props} isEditing={puck.isEditing} />
      ),
    },

    RunnerVideoSection: {
      label: 'Runner Video Banner',
      fields: {
        headline: {
          type: 'text',
          label: 'Headline',
          contentEditable: true,
        },
        showQuote: {
          type: 'radio',
          label: 'Bottom Quote Block',
          options: SHOW_HIDE_OPTIONS,
        },
        quote: {
          type: 'textarea',
          label: 'Quote Text',
          contentEditable: true,
        },
        videoSrc: { type: 'text', label: 'Background Video Path / URL' },
        posterSrc: { type: 'text', label: 'Poster Image Path / URL' },
      },
      defaultProps: {
        headline: 'This Build For People To Move',
        showQuote: true,
        quote:
          '“Laziness doesn\'t kill you instantly. it slowly steals your dreams until you realize it\'s already too late.”',
        videoSrc: '/assets/gym-runner.mp4',
        posterSrc: '/assets/gym-runner.png',
      },
      render: ({ puck, ...props }) => (
        <RunnerVideoBlock {...props} isEditing={puck.isEditing} />
      ),
    },

    FounderNoteSection: {
      label: "Founder's Note",
      fields: {
        showTopBar: {
          type: 'radio',
          label: 'Top Index Bar',
          options: SHOW_HIDE_OPTIONS,
        },
        topIndex: { type: 'text', label: 'Top Index Label' },
        topTag: { type: 'text', label: 'Top Right Tag' },
        watermark: { type: 'text', label: 'Background Watermark' },
        showSketchArt: {
          type: 'radio',
          label: 'Founder Sketch Artwork',
          options: SHOW_HIDE_OPTIONS,
        },
        sketchImage: { type: 'text', label: 'Founder Sketch Image' },
        quote: {
          type: 'textarea',
          label: 'Founder Quote',
          contentEditable: true,
        },
      },
      defaultProps: {
        showTopBar: true,
        topIndex: "07 / FOUNDER'S NOTE",
        topTag: 'VINTZ SPORTWEAR — MANIFESTO',
        watermark: 'VINTZ',
        showSketchArt: true,
        sketchImage: '/assets/founder-sketch.png',
        quote:
          '“ We didn\'t create Vintz just to follow trends. We built it for everyone who shows up every day, pushes past limits, and refuses to stand still. ”  ~Vintz',
      },
      render: ({ puck, ...props }) => (
        <FounderNoteBlock {...props} isEditing={puck.isEditing} />
      ),
    },

    FooterSection: {
      label: 'Footer',
      fields: {
        connectTitle: { type: 'text', label: 'Socials Heading' },
        socials: {
          type: 'array',
          label: 'Social Links (+ / -)',
          getItemSummary: (item) => item.label || 'Social',
          defaultItemProps: {
            label: 'Vintz',
            url: 'https://instagram.com',
            iconSrc: '/assets/icon-instagram.svg',
          },
          arrayFields: {
            label: { type: 'text', label: 'Handle / Label' },
            url: { type: 'text', label: 'Profile URL' },
            iconSrc: { type: 'text', label: 'Icon SVG Path' },
          },
        },
        productHeading: { type: 'text', label: 'Products Column Heading' },
        productLinks: {
          type: 'array',
          label: 'Product Quick Links (+ / -)',
          getItemSummary: (item) => item.label || 'Product Link',
          defaultItemProps: {
            label: 'VINTZ Tee',
            href: '#variant',
          },
          arrayFields: {
            label: { type: 'text', label: 'Label' },
            href: { type: 'text', label: 'Anchor / URL' },
          },
        },
        showCenterBrand: {
          type: 'radio',
          label: 'Giant Center Watermark & Emblem',
          options: SHOW_HIDE_OPTIONS,
        },
        tagline: { type: 'text', label: 'Center Tagline' },
        watermark: { type: 'text', label: 'Center Giant Watermark' },
        collabEmail: { type: 'text', label: 'Collaboration Email' },
      },
      defaultProps: {
        connectTitle: 'Connect With Us',
        socials: [
          {
            label: 'Vintz',
            url: 'https://instagram.com',
            iconSrc: '/assets/icon-instagram.svg',
          },
          {
            label: 'Vintz',
            url: 'https://tiktok.com',
            iconSrc: '/assets/icon-tiktok.svg',
          },
          {
            label: 'Vintz',
            url: 'https://pinterest.com',
            iconSrc: '/assets/icon-pinterest.svg',
          },
        ],
        productHeading: 'Our Product',
        productLinks: [
          { label: 'Sleveless T-Shirt', href: '#variant' },
          { label: 'T-Shirt 1', href: '#variant' },
          { label: 'T-Shirt', href: '#variant' },
        ],
        showCenterBrand: true,
        tagline: 'COMFORTABLE & AFFORDABLE',
        watermark: 'VINTZ',
        collabEmail: 'collab@vintzsportwear.com',
      },
      render: (props) => <FooterBlock {...props} />,
    },
  },
};

export const defaultPuckData: Data<VintzBlocks, VintzRootProps> = {
  root: {
    props: {
      title: 'VINTZ — SportWear Built For People To Move',
      brandName: 'VINTZ',
      logoSrc: '/assets/black-logo.png',
      showCta: true,
      ctaLabel: 'Marketplace',
      showNavbar: true,
      navLinks: [
        { label: 'Home', href: '#home' },
        { label: 'Variant', href: '#variant' },
        { label: 'Spec', href: '#spec' },
      ],
    },
  },
  content: [
    {
      type: 'HeroMoveDetail',
      props: {
        id: 'hero-move-detail-default',
        ...puckConfig.components.HeroMoveDetail.defaultProps!,
      },
    },
    {
      type: 'SpiritsSection',
      props: {
        id: 'spirits-section-default',
        ...puckConfig.components.SpiritsSection.defaultProps!,
      },
    },
    {
      type: 'ProductLineSection',
      props: {
        id: 'product-line-default',
        ...puckConfig.components.ProductLineSection.defaultProps!,
      },
    },
    {
      type: 'RunnerVideoSection',
      props: {
        id: 'runner-video-default',
        ...puckConfig.components.RunnerVideoSection.defaultProps!,
      },
    },
    {
      type: 'FounderNoteSection',
      props: {
        id: 'founder-note-default',
        ...puckConfig.components.FounderNoteSection.defaultProps!,
      },
    },
    {
      type: 'FooterSection',
      props: {
        id: 'footer-section-default',
        ...puckConfig.components.FooterSection.defaultProps!,
      },
    },
  ],
};
