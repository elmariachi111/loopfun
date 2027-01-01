# Rates checked against vendor pages on 2026-12-25. Results feed content/guide/hosts/fleet-economics.mdx.
import math
H=60      # active hours per agent-month
VCPU_ACT=0.5; MEM_ACT=2; VCPU_REQ=2; MEM_REQ=4; DISK=10
Ns=[3,5,10,20,50,100]
def per_hour():
    return {
     'E2B': VCPU_REQ*0.0504+MEM_REQ*0.0162,
     'Modal': (VCPU_ACT/2)*0.1419+MEM_ACT*0.024,
     'DO': VCPU_ACT*0.044+MEM_REQ*0.0095,
     'Sprites': VCPU_ACT*0.0385+MEM_ACT*0.021875+DISK*0.000683,
     'AgentCore': VCPU_ACT*0.1276+MEM_ACT*0.0169,
     'ClaudeMA': 0.08,
     'CF-Sandbox': VCPU_ACT*0.072+4*0.009+8*0.000252,
     'CF-DO': 0.125*3600*12.5e-6,
    }
ph=per_hour()
for k,v in ph.items(): print(f"{k:12s} ${v:.4f}/h  agent-month ${v*H:.2f}  always-on ${v*730:.1f}")
def fleet(k,N):
    c=ph[k]*H
    if k=='E2B': return 150+N*c
    if k=='Modal': return max(0,N*c-30)
    if k=='DO': return N*(c+DISK*0.05)
    if k=='Sprites': return N*(c+DISK*0.02)  # Developer plan. The Free plan's $5 only counts if the month stays under $5.
    if k=='AgentCore': return N*c
    if k=='ClaudeMA': return N*c
    if k=='CF-Sandbox': return 5+max(0,N*c-0.73)
    if k=='CF-DO': return 5+math.ceil(max(0,N*0.125*3600*H-400000)/1e6)*12.5  # rounded up to the next million GB-s
for k in ph:
    print(f"{k:12s}", "  ".join(f"{N}:{fleet(k,N):8.2f}" for N in Ns))
print("MyClaw", [N*20 for N in Ns], [round(N*200/12,2) for N in Ns])
# Active hours a month at which a $20 flat fee (MyClaw Pro) beats each meter, and as a share of 730 h
for k in ph: print(f"break-even {k:12s} {20/ph[k]:7.0f} h  {20/ph[k]/730:.0%}")
# Idle tails at 24 wakes a day: memory (and disk) held for the default timeout after each wake
print("idle tail DigitalOcean 15 min, 4 GB:", 24*30*0.25*4*0.0095)
print("idle tail Cloudflare Sandbox 10 min (SDK 0.x default), standard-1:", 24*30/6*(4*0.009+8*0.000252))
print("tokens/agent-month uncached 500k in+20k out per h @3/15:", H*(0.5*3+0.02*15))
