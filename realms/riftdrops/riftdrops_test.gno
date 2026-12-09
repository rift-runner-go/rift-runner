package riftdrops

import (
	"strings"
	"testing"
)

const (
	adm = "g1jg8mtutu9khhfwc4nxmuhcpftf0pajdhfvsqf5"
	p1  = "g1ecely4gjy0yl6s9kt409ll330q9hk2lj9ls3ec"
	p2  = "g1us8428u2a5satrlxzagqqa5m6vmuze025anjlj"
)

func reset() {
	admin = adm
	drops = map[string]*Drop{}
	order = nil
	claims = map[string][]*Claim{}
	has = map[string]bool{}
	gbal = map[string]int64{}
	creditID = map[string]bool{}
	cashOpen = false
	reqs = nil
}

func TestAdminOnly(t *testing.T) {
	reset()
	if addDrop(p1, "chicken", "Chicken voucher", 2, 300) != ErrAdmin {
		t.Fatal("players cannot add drops")
	}
	if err := addDrop(adm, "chicken", "Chicken voucher", 2, 300); err != nil {
		t.Fatal(err)
	}
	if addDrop(adm, "chicken", "again", 2, 300) != ErrExists || addDrop(adm, "Bad-Id", "x", 2, 1) != ErrID {
		t.Fatal("id rules")
	}
	if setDrop(p1, "chicken", 5, 1, true) != ErrAdmin {
		t.Fatal("players cannot change drops")
	}
}

func TestSupplyAndOnePerAddress(t *testing.T) {
	reset()
	addDrop(adm, "chicken", "Chicken voucher", 1, 300)
	if err := claim(p1, "chicken", 1); err != nil {
		t.Fatal(err)
	}
	if claim(p1, "chicken", 2) != ErrHas {
		t.Fatal("one per address")
	}
	if claim(p2, "chicken", 3) != ErrSoldOut {
		t.Fatal("supply is a hard cap")
	}
	if setDrop(adm, "chicken", 0, 300, true) != ErrValue {
		t.Fatal("supply cannot go below claimed")
	}
	if err := revoke(adm, "chicken", p1); err != nil || Left("chicken") != 1 {
		t.Fatal("revoke frees the slot")
	}
	if claim(p2, "chicken", 4) != nil || deliver(adm, "chicken", p2, "sent by DM") != nil {
		t.Fatal("claim + deliver")
	}
	if !strings.Contains(Claims("chicken"), p2+"|4|1|sent by DM") {
		t.Fatal("claims list")
	}
	setDrop(adm, "chicken", 5, 300, false)
	if claim(p1, "chicken", 5) != ErrOff {
		t.Fatal("inactive drop")
	}
	if !strings.Contains(Drops(), "chicken|Chicken voucher|5|1|300|0") {
		t.Fatal("drops list: " + Drops())
	}
}

func TestGNotWithdrawableUntilAdminPays(t *testing.T) {
	reset()
	if credit(p1, p1, 1000, "x") != ErrAdmin {
		t.Fatal("only admin credits")
	}
	if credit(adm, p1, 5000, "run-1") != nil || credit(adm, p1, 5000, "run-1") != ErrCreditID {
		t.Fatal("credit id once")
	}
	if _, err := request(p1, 1000, 1); err != ErrCashOff {
		t.Fatal("cash-out closed by default")
	}
	cashOpen = true
	if _, err := request(p1, 9000, 1); err != ErrBalance {
		t.Fatal("cannot request more than balance")
	}
	id, err := request(p1, 3000, 1)
	if err != nil || GOf(p1) != 2000 {
		t.Fatal("request moves G out of the balance")
	}
	if _, err := markPaid(p2, id, 3000, 2); err != ErrAdmin {
		t.Fatal("only admin pays")
	}
	if _, err := markPaid(adm, id, 100, 2); err != ErrPayAmount {
		t.Fatal("exact amount")
	}
	if _, err := markPaid(adm, id, 3000, 2); err != nil {
		t.Fatal(err)
	}
	if _, err := markPaid(adm, id, 3000, 3); err != ErrReq {
		t.Fatal("paid once")
	}
	if !strings.Contains(Requests(), "1|"+p1+"|3000|1|1") {
		t.Fatal("requests list")
	}
}

func TestRender(t *testing.T) {
	reset()
	addDrop(adm, "chicken", "Chicken voucher", 10, 300)
	if !strings.Contains(Render(""), "Chicken voucher | 10 / 10") {
		t.Fatal(Render(""))
	}
}
