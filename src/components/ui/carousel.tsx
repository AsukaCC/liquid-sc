"use client"

import * as React from "react"
import { cn } from "cn"
import useEmblaCarousel, {
  type UseEmblaCarouselType,
} from "embla-carousel-react"
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { useDirection } from "@/components/ui/direction"
import { useLiquidLocale } from "@/components/ui/locale"

type CarouselApi = UseEmblaCarouselType[1]
type UseCarouselParameters = Parameters<typeof useEmblaCarousel>
type CarouselOptions = UseCarouselParameters[0]
type CarouselPlugin = UseCarouselParameters[1]

type CarouselProps = {
  opts?: CarouselOptions
  plugins?: CarouselPlugin
  orientation?: "horizontal" | "vertical"
  setApi?: (api: CarouselApi) => void
}

type CarouselContextProps = {
  carouselRef: ReturnType<typeof useEmblaCarousel>[0]
  api: ReturnType<typeof useEmblaCarousel>[1]
  scrollPrev: () => void
  scrollNext: () => void
  scrollTo: (index: number) => void
  canScrollPrev: boolean
  canScrollNext: boolean
  selectedIndex: number
  scrollSnaps: number[]
} & CarouselProps

const CarouselContext = React.createContext<CarouselContextProps | null>(null)

function useCarousel() {
  const context = React.useContext(CarouselContext)

  if (!context) {
    throw new Error("useCarousel must be used within a <Carousel />")
  }

  return context
}

function Carousel({
  orientation = "horizontal",
  opts,
  setApi,
  plugins,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & CarouselProps) {
  const { dir: localeDir } = useLiquidLocale()
  const contextDir = useDirection()
  const dir = contextDir ?? localeDir
  const resolvedOrientation =
    orientation || (opts?.axis === "y" ? "vertical" : "horizontal")
  const [carouselRef, api] = useEmblaCarousel(
    {
      direction: dir,
      ...opts,
      axis: resolvedOrientation === "horizontal" ? "x" : "y",
    },
    plugins
  )
  const [canScrollPrev, setCanScrollPrev] = React.useState(false)
  const [canScrollNext, setCanScrollNext] = React.useState(false)
  const [selectedIndex, setSelectedIndex] = React.useState(0)
  const [scrollSnaps, setScrollSnaps] = React.useState<number[]>([])

  const onSelect = React.useCallback((embla: CarouselApi) => {
    if (!embla) return
    setCanScrollPrev(embla.canScrollPrev())
    setCanScrollNext(embla.canScrollNext())
    setSelectedIndex(embla.selectedScrollSnap())
    setScrollSnaps(embla.scrollSnapList())
  }, [])

  const scrollPrev = React.useCallback(() => {
    api?.scrollPrev()
  }, [api])

  const scrollNext = React.useCallback(() => {
    api?.scrollNext()
  }, [api])

  const scrollTo = React.useCallback(
    (index: number) => {
      api?.scrollTo(index)
    },
    [api]
  )

  const handleKeyDown = React.useCallback(
    (event: React.KeyboardEvent<HTMLDivElement>) => {
      if (resolvedOrientation === "vertical") {
        if (event.key === "ArrowUp") {
          event.preventDefault()
          scrollPrev()
        } else if (event.key === "ArrowDown") {
          event.preventDefault()
          scrollNext()
        }
        return
      }
      const isRtl = dir === "rtl"
      if (event.key === "ArrowLeft") {
        event.preventDefault()
        if (isRtl) scrollNext()
        else scrollPrev()
      } else if (event.key === "ArrowRight") {
        event.preventDefault()
        if (isRtl) scrollPrev()
        else scrollNext()
      }
    },
    [dir, resolvedOrientation, scrollPrev, scrollNext]
  )

  React.useEffect(() => {
    if (!api || !setApi) return
    setApi(api)
  }, [api, setApi])

  React.useEffect(() => {
    if (!api) return
    // eslint-disable-next-line react-hooks/set-state-in-effect -- initial sync from the external Embla instance
    onSelect(api)
    api.on("reInit", onSelect)
    api.on("select", onSelect)

    return () => {
      api.off("reInit", onSelect)
      api.off("select", onSelect)
    }
  }, [api, onSelect])

  return (
    <CarouselContext.Provider
      value={{
        carouselRef,
        api,
        opts,
        orientation: resolvedOrientation,
        scrollPrev,
        scrollNext,
        scrollTo,
        canScrollPrev,
        canScrollNext,
        selectedIndex,
        scrollSnaps,
      }}
    >
      <div
        onKeyDownCapture={handleKeyDown}
        className={cn("relative", className)}
        role="region"
        aria-roledescription="carousel"
        data-slot="carousel"
        {...props}
      >
        {children}
      </div>
    </CarouselContext.Provider>
  )
}

function CarouselContent({ className, ...props }: React.ComponentProps<"div">) {
  const { carouselRef, orientation } = useCarousel()

  return (
    <div
      ref={carouselRef}
      className="overflow-hidden"
      data-slot="carousel-content"
    >
      <div
        className={cn(
          "flex",
          orientation === "horizontal" ? "-ms-4" : "-mt-4 flex-col",
          className
        )}
        {...props}
      />
    </div>
  )
}

function CarouselItem({ className, ...props }: React.ComponentProps<"div">) {
  const { orientation } = useCarousel()

  return (
    <div
      role="group"
      aria-roledescription="slide"
      data-slot="carousel-item"
      className={cn(
        "min-w-0 shrink-0 grow-0 basis-full",
        orientation === "horizontal" ? "ps-4" : "pt-4",
        className
      )}
      {...props}
    />
  )
}

function CarouselPrevious({
  className,
  variant = "outline",
  size = "icon-sm",
  disabled,
  onClick,
  ...props
}: React.ComponentProps<typeof Button>) {
  const { orientation, scrollPrev, canScrollPrev } = useCarousel()
  const { messages } = useLiquidLocale()

  return (
    <Button
      data-slot="carousel-previous"
      variant={variant}
      size={size}
      className={cn(
        "absolute touch-manipulation rounded-full",
        orientation === "horizontal"
          ? "inset-y-0 -start-12 my-auto"
          : "inset-x-0 -top-12 mx-auto",
        className
      )}
      disabled={disabled ?? !canScrollPrev}
      onClick={(event) => {
        scrollPrev()
        onClick?.(event)
      }}
      {...props}
    >
      <ChevronLeftIcon
        aria-hidden="true"
        className={
          orientation === "horizontal" ? "rtl:rotate-180" : "rotate-90"
        }
      />
      <span className="sr-only">{messages.previousSlide}</span>
    </Button>
  )
}

function CarouselNext({
  className,
  variant = "outline",
  size = "icon-sm",
  disabled,
  onClick,
  ...props
}: React.ComponentProps<typeof Button>) {
  const { orientation, scrollNext, canScrollNext } = useCarousel()
  const { messages } = useLiquidLocale()

  return (
    <Button
      data-slot="carousel-next"
      variant={variant}
      size={size}
      className={cn(
        "absolute touch-manipulation rounded-full",
        orientation === "horizontal"
          ? "inset-y-0 -end-12 my-auto"
          : "inset-x-0 -bottom-12 mx-auto",
        className
      )}
      disabled={disabled ?? !canScrollNext}
      onClick={(event) => {
        scrollNext()
        onClick?.(event)
      }}
      {...props}
    >
      <ChevronRightIcon
        aria-hidden="true"
        className={
          orientation === "horizontal" ? "rtl:rotate-180" : "rotate-90"
        }
      />
      <span className="sr-only">{messages.nextSlide}</span>
    </Button>
  )
}

function CarouselDots({ className, ...props }: React.ComponentProps<"div">) {
  const { scrollSnaps, selectedIndex, scrollTo } = useCarousel()

  if (scrollSnaps.length <= 1) return null

  return (
    <div
      data-slot="carousel-dots"
      role="group"
      className={cn("mt-3 flex items-center justify-center gap-1.5", className)}
      {...props}
    >
      {scrollSnaps.map((_, index) => {
        const isActive = index === selectedIndex
        return (
          <button
            key={index}
            type="button"
            aria-current={isActive ? "true" : undefined}
            aria-label={`${index + 1} / ${scrollSnaps.length}`}
            data-active={isActive ? "" : undefined}
            onClick={() => scrollTo(index)}
            className={cn(
              "relative h-1.5 rounded-full transition-[width,background-color,box-shadow] duration-240 ease-[var(--ease-liquid-spring)] outline-none after:absolute after:-inset-x-1.5 after:-inset-y-3 focus-visible:shadow-focus motion-reduce:transition-none",
              isActive
                ? "w-5 bg-primary"
                : "w-1.5 bg-foreground/30 hover:bg-foreground/50"
            )}
          />
        )
      })}
    </div>
  )
}

export {
  type CarouselApi,
  Carousel,
  CarouselContent,
  CarouselDots,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
  useCarousel,
}
