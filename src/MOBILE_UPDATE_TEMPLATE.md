# Mobile Optimization Pattern

Apply this pattern to all remaining list components:

## Header Pattern
```tsx
<div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-0">
  <div>
    <h2>Title</h2>
    <p className="text-[#34656D] text-sm">Description</p>
  </div>
  <Button className="bg-[#34656D] hover:bg-[#34656D]/90 text-[#FAF8F1] w-full sm:w-auto">
    <Plus size={18} className="sm:w-4 sm:h-4" />
    <span className="ml-2">Add Item</span>
  </Button>
</div>
```

## Search Pattern
```tsx
<Card className="bg-white border-[#34656D]/20">
  <CardContent className="pt-4 sm:pt-6">
    <div className="relative">
      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#34656D]/50" size={18} />
      <Input className="pl-10 border-[#34656D]/30 focus:border-[#34656D] h-11" />
    </div>
  </CardContent>
</Card>
```

## Mobile Card View
```tsx
<div className="block lg:hidden space-y-3">
  {items.map((item) => (
    <Card key={item.id} className="bg-white border-[#34656D]/20">
      <CardContent className="pt-4 pb-4">
        {/* Content */}
      </CardContent>
    </Card>
  ))}
</div>
```

## Desktop Table View
```tsx
<Card className="hidden lg:block bg-white border-[#34656D]/20">
  <CardContent className="pt-6">
    <div className="overflow-x-auto">
      <Table>{/* Table content */}</Table>
    </div>
  </CardContent>
</Card>
```

## Dialog Pattern
```tsx
<DialogContent className="max-w-[95vw] sm:max-w-2xl max-h-[90vh] overflow-y-auto">
  {/* Form with grid-cols-1 sm:grid-cols-2 */}
</DialogContent>
```
