export function Logos() {
  const companies = [
    { name: "Acme Corp", stat: "300% increase", metric: "in conversions" },
    { name: "TechFlow", stat: "45% faster", metric: "time to market" },
    { name: "DataSync", stat: "2.1M users", metric: "tested daily" },
    { name: "CloudScale", stat: "99.99%", metric: "uptime achieved" },
  ]

  return (
    <section className="border-y border-border bg-secondary/30 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm text-muted-foreground mb-8">TRUSTED BY ENGINEERING TEAMS AT</p>
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {companies.map((company) => (
            <div key={company.name} className="text-center">
              <div className="text-xl font-bold">{company.stat}</div>
              <div className="text-sm text-muted-foreground">{company.metric}</div>
              <div className="mt-2 text-sm font-medium text-muted-foreground">{company.name}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
