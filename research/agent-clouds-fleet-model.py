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
    if k=='Sprites': return max(0,N*(c+DISK*0.02)-5)
    if k=='AgentCore': return N*c
    if k=='ClaudeMA': return N*c
    if k=='CF-Sandbox': return 5+max(0,N*c-0.73)
    if k=='CF-DO': return 5+max(0,N*0.125*3600*H-400000)*12.5e-6
for k in ph:
    print(f"{k:12s}", "  ".join(f"{N}:{fleet(k,N):8.2f}" for N in Ns))
print("MyClaw", [N*20 for N in Ns], [round(N*200/12,2) for N in Ns])
# Sprites hero for 50/100
for N in (50,100):
    cpu=N*VCPU_ACT*H; ram=N*MEM_ACT*H
    over=max(0,cpu-1200)*0.0385+max(0,ram-4800)*0.021875
    print("Hero",N,100+over+N*DISK*0.000683*H+N*DISK*0.02)
print("tokens/agent-month uncached 500k in+20k out per h @3/15:", H*(0.5*3+0.02*15))
